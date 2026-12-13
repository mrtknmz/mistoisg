#!/usr/bin/env python3
"""Generate Turkish lesson narration and synchronize it with the displayed text."""

import argparse
import asyncio
from difflib import SequenceMatcher
import hashlib
import json
import os
import re
import subprocess
import tempfile
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "audio" / "lessons"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Native tr-TR-EmelNeural at 0% rate / 0Hz pitch preserves pure neural prosody
# without DSP phase-vocoder time/pitch distortion.
VOICE = "tr-TR-EmelNeural"
RATE = "+0%"
PITCH = "+0Hz"

# ---------------------------------------------------------------------------
# 1. Turkish Number-to-Words Converter
# ---------------------------------------------------------------------------
ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]

ORDINAL_MAP = {
    1: "birinci", 2: "ikinci", 3: "üçüncü", 4: "dördüncü", 5: "beşinci",
    6: "altıncı", 7: "yedinci", 8: "sekizinci", 9: "dokuzuncu", 10: "onuncu",
    11: "on birinci", 12: "on ikinci", 13: "on üçüncü", 14: "on dördüncü",
    15: "on beşinci", 16: "on altıncı", 17: "on yedinci", 18: "on sekizinci",
    19: "on dokuzuncu", 20: "yirminci", 21: "yirmi birinci", 22: "yirmi ikinci",
    23: "yirmi üçüncü", 24: "yirmi dördüncü", 25: "yirmi beşinci",
    26: "yirmi altıncı", 27: "yirmi yedinci", 28: "yirmi sekizinci",
    29: "yirmi dokuzuncu", 30: "otuzuncu", 32: "otuz ikinci",
    34: "otuz dördüncü", 37: "otuz yedinci", 39: "otuz dokuzuncu",
    40: "kırkıncı", 48: "kırk sekizinci", 50: "ellinci",
    68: "altmış sekizinci", 72: "yetmiş ikinci", 84: "seksen dördüncü",
    90: "doksanıncı", 95: "doksan beşinci", 99: "doksan dokuzuncu",
    100: "yüzüncü", 110: "yüz onuncu",
}


def int_to_tr(n: int) -> str:
    if n == 0:
        return "sıfır"
    if n < 0:
        return "eksi " + int_to_tr(-n)

    parts = []

    def under_1000(x: int) -> list[str]:
        res = []
        h = x // 100
        rem = x % 100
        t = rem // 10
        o = rem % 10
        if h == 1:
            res.append("yüz")
        elif h > 1:
            res.append(ONES[h])
            res.append("yüz")
        if t > 0:
            res.append(TENS[t])
        if o > 0:
            res.append(ONES[o])
        return res

    millions = n // 1_000_000
    rem = n % 1_000_000
    thousands = rem // 1000
    rest = rem % 1000

    if millions > 0:
        parts.extend(under_1000(millions))
        parts.append("milyon")
    if thousands == 1:
        parts.append("bin")
    elif thousands > 1:
        parts.extend(under_1000(thousands))
        parts.append("bin")
    if rest > 0:
        parts.extend(under_1000(rest))
    return " ".join(parts)


def num_str_to_tr(s: str) -> str:
    """Convert Turkish integer or decimal string (e.g. '1.000', '0,075', '7,5') to words."""
    s = s.strip()
    if not s:
        return ""
    if re.fullmatch(r"\d{1,3}(?:\.\d{3})+", s):
        return int_to_tr(int(s.replace(".", "")))
    if re.fullmatch(r"\d+", s):
        return int_to_tr(int(s))
    if re.fullmatch(r"\d+,\d+", s):
        whole_s, frac_s = s.split(",", 1)
        whole = int(whole_s)
        if frac_s == "5" and whole >= 1:
            return f"{int_to_tr(whole)} buçuk"
        whole_w = int_to_tr(whole)
        fraction = (
            " ".join(int_to_tr(int(digit)) for digit in frac_s)
            if frac_s.startswith("0") or len(frac_s) > 2
            else int_to_tr(int(frac_s))
        )
        return f"{whole_w} virgül {fraction}"
    return s


# ---------------------------------------------------------------------------
# 2. Domain Phonetic Dictionaries (Medical, Legal, Chemical, Eponyms)
# ---------------------------------------------------------------------------
EXACT_TOKEN_MAP = {
    # Chemical formulas & biomarkers
    "CO₂": "karbon dioksit",
    "CO": "karbon monoksit",
    "CO'ya": "karbon monoksite",
    "CO₂/CH₄/N₂O": "karbon dioksit, metan ve diazot monoksit",
    "H₂S": "hidrojen sülfür",
    "CS₂": "karbon disülfür",
    "CS₂'nin": "karbon disülfürün",
    "SO₂": "kükürt dioksit",
    "NO₂": "azot dioksit",
    "NOₓ": "azot oksitler",
    "N₂O": "diazot monoksit",
    "NH₃": "amonyak",
    "PH₃": "fosfin",
    "AsH₃": "arsin",
    "CH₄": "metan",
    "CCl₄": "karbon tetraklorür",
    "COCl₂": "fosgen",
    "SiO₂": "silisyum dioksit",
    "%SiO₂": "yüzde silisyum dioksit",
    "HCl": "hidrojen klorür",
    "HCN": "hidrojen siyanür",
    "HF": "hidroflorik asit",
    "O₂": "oksijen",
    "O₂'de": "oksijende",
    "N₂": "azot",
    "O₃": "ozon",
    "Cl₂": "klor",
    "ZnO": "çinko oksit",
    "NaOH": "sodyum hidroksit",
    "C₆H₆": "benzen",
    "Ni(CO)₄": "nikel karbonil",
    "CaNa₂-EDTA": "kalsiyum disodyum etilendiamin tetraasetat",
    "CaNa₂-EDTA'dan": "kalsiyum disodyum etilendiamin tetraasetattan",
    "Fe²⁺": "iki değerlikli demir",
    "Fe³⁺": "üç değerlikli demir",
    "β₂-mikroglobulin": "beta iki mikroglobulin",
    "β₂-Mikroglobulin": "beta iki mikroglobulin",
    "β₂-mikroglobulinüri": "beta iki mikroglobulinüri",
    "LD₅₀": "öldürücü doz elli",
    "PM₁₀": "partikül madde on",
    "PM₂,₅": "partikül madde iki buçuk",
    "B₁₂a": "B on iki a",
    "B₁₂": "B on iki",
    "K₁": "K bir",
    "H₀": "sıfır hipotezi",
    "H₀'ın": "sıfır hipotezinin",
    "χ²": "ki kare",
    "α": "alfa",
    "β": "beta",
    "γ": "gama",
    "½": "yarım",
    "3,7×10¹⁰": "üç virgül yedi çarpı on üzeri on",
    "pH": "pe haş",
    "PH": "pe haş",
    "Q": "ku",
    "X": "iks",
    # Spirometry & Physiology (Natural Turkish Medical Professor Phrasing)
    "FEV₁": "birinci saniye zorlu ekspirasyon hacmi",
    "FEV₁'de": "birinci saniye zorlu ekspirasyon hacminde",
    "FVC": "zorlu vital kapasite",
    "FEV₁/FVC": "birinci saniye zorlu ekspirasyon hacminin zorlu vital kapasiteye oranı",
    "FEV₁/FVC'nin": "birinci saniye zorlu ekspirasyon hacminin zorlu vital kapasiteye oranının",
    "FVC/FEV₁": "zorlu vital kapasitenin birinci saniye zorlu ekspirasyon hacmine oranı",
    "DLCO": "karbon monoksit difüzyon kapasitesi",
    "PEF": "tepe akım hızı",
    "TLC": "toplam akciğer kapasitesi",
    "VO₂max": "maksimum oksijen tüketimi",
    "VO₂max'ın": "maksimum oksijen tüketiminin",
    # Units
    "mg/m³": "miligram bölü metreküp",
    "mg/m³'tür": "miligram bölü metreküptür",
    "mg/m³'ü": "miligram bölü metreküpü",
    "mg/m³'ün": "miligram bölü metreküpün",
    "lif/cm³": "lif bölü santimetreküp",
    "lif/cm³'tür": "lif bölü santimetreküptür",
    "m/s²": "metre bölü saniye kare",
    "m/s²'dir": "metre bölü saniye karedir",
    "m/s": "metre bölü saniye",
    "µg/100": "mikrogram bölü yüz",
    "mIU/mL": "mili internasyonal ünite bölü mililitre",
    "mIU/mL'dir": "mili internasyonal ünite bölü mililitredir",
    "mIU/mL'nin": "mili internasyonal ünite bölü mililitrenin",
    "mSv/yıl": "milisivert bölü yıl",
    "mSv/yıldır": "milisivert bölü yıldır",
    "mSv": "milisivert",
    "Sv": "sivert",
    "Gy": "grey",
    "mGy": "miligrey",
    "µg/dL": "mikrogram bölü desilitre",
    "μg/dL": "mikrogram bölü desilitre",
    "mg/dL": "miligram bölü desilitre",
    "ng/mL": "nanogram bölü mililitre",
    "dL": "desilitre",
    "Bq": "bekerel",
    "Ci": "küri",
    "dB(A)": "desibel A",
    "dB(C)": "desibel C",
    "dB(A)'ya": "desibel A değerine",
    "dB": "desibel",
    "Hz": "hertz",
    "kHz": "kilohertz",
    "°C": "santigrat derece",
    "°C'de": "santigrat derecede",
    "°C'den": "santigrat dereceden",
    "°C'nin": "santigrat derecenin",
    "°C'yi": "santigrat dereceyi",
    "°C'ye": "santigrat dereceye",
    "m²": "metrekare",
    "m³": "metreküp",
    "cm": "santimetre",
    "cm'den": "santimetreden",
    "cm'yi": "santimetreyi",
    "mm": "milimetre",
    "mm³": "milimetreküp",
    "µm": "mikrometre",
    "µm'den": "mikrometreden",
    "nm": "nanometre",
    "mL": "mililitre",
    "mL'yi": "mililitreyi",
    "g/dL": "gram bölü desilitre",
    "mg/dL": "miligram bölü desilitre",
    "mg/L": "miligram bölü litre",
    "mg/kg": "miligram bölü kilogram",
    "kg/m²": "kilogram bölü metrekare",
    "kg/cm²": "kilogram bölü santimetrekare",
    "kg": "kilogram",
    "kg'dan": "kilogramdan",
    "kg'lık": "kilogramlık",
    "mg": "miligram",
    "µg": "mikrogram",
    "ppm": "milyonda kısım",
    "ppm'den": "milyonda kısımdan",
    "ppm'dir": "milyonda kısımdır",
    "atm": "atmosfer",
    "mmHg": "milimetre cıva",
    "kcal": "kilokalori",
    "lm/m²": "lümen bölü metrekare",
    "lx": "lüks",
    "lm": "lümen",
    "cd": "kandela",
    "mA": "miliamper",
    "dk": "dakika",
    "dk'da": "dakikada",
    "sn": "saniye",
    "sn'de": "saniyede",
    "sa": "saat",
    "sa/ay": "saat bölü ay",
    "hf": "hafta",
    "hf'de": "haftada",
    "atım/dk": "atım bölü dakika",
    "100–120/dk": "dakikada yüz ila yüz yirmi",
    "136/dk": "dakikada yüz otuz altı",
    "2100/mm³": "iki bin yüz bölü milimetreküp",
    "48.000/mm³": "kırk sekiz bin bölü milimetreküp",
    # Turkish & International Initialisms (Natural Academic Expansion)
    "RG": "sayılı Resmî Gazete",
    "RG'de": "sayılı Resmî Gazetede",
    "RG'nin": "sayılı Resmî Gazetenin",
    "RGY": "Radyasyon Güvenliği Yönetmeliği",
    "İSG": "İş Sağlığı ve Güvenliği",
    "İSG-2": "İşyeri Hekimliği İkinci Dönem",
    "İSG-KATİP": "İş Sağlığı ve Güvenliği Kayıt, Takip ve İzleme Programı",
    "İSG-KATİP'te": "İş Sağlığı ve Güvenliği Kayıt, Takip ve İzleme Programında",
    "İSGB": "İşyeri Sağlık ve Güvenlik Birimi",
    "İSGB'de": "İşyeri Sağlık ve Güvenlik Biriminde",
    "OSGB": "Ortak Sağlık ve Güvenlik Birimi",
    "OSGB'de": "Ortak Sağlık ve Güvenlik Biriminde",
    "OSGB'den": "Ortak Sağlık ve Güvenlik Biriminden",
    "OSGB'ler": "Ortak Sağlık ve Güvenlik Birimleri",
    "OSGB'lerde": "Ortak Sağlık ve Güvenlik Birimlerinde",
    "OSGB'lerin": "Ortak Sağlık ve Güvenlik Birimlerinin",
    "İSGGM": "İş Sağlığı ve Güvenliği Genel Müdürlüğü",
    "İSGGM'nin": "İş Sağlığı ve Güvenliği Genel Müdürlüğünün",
    "İSGGM'ye": "İş Sağlığı ve Güvenliği Genel Müdürlüğüne",
    "İSGÜM": "İş Sağlığı ve Güvenliği Araştırma ve Geliştirme Enstitüsü",
    "İSGÜM'e": "İş Sağlığı ve Güvenliği Araştırma ve Geliştirme Enstitüsüne",
    "İSİG": "İşçi Sağlığı ve İş Güvenliği",
    "İYH": "işyeri hekimi",
    "İGU": "iş güvenliği uzmanı",
    "İGU'dan": "iş güvenliği uzmanından",
    "İGU'nun": "iş güvenliği uzmanının",
    "DSP": "diğer sağlık personeli",
    "SGK": "Sosyal Güvenlik Kurumu",
    "SGK'nın": "Sosyal Güvenlik Kurumunun",
    "SGK'ya": "Sosyal Güvenlik Kurumuna",
    "NDK": "Nükleer Düzenleme Kurumu",
    "TBK": "Türk Borçlar Kanunu",
    "TCK": "Türk Ceza Kanunu",
    "TSK": "Türk Silahlı Kuvvetleri",
    "TBMM'nin": "Türkiye Büyük Millet Meclisinin",
    "TBMM": "Türkiye Büyük Millet Meclisi",
    "TTB": "Türk Tabipleri Birliği",
    "TTB'nin": "Türk Tabipleri Birliğinin",
    "TMMOB": "Türk Mühendis ve Mimar Odaları Birliği",
    "MEB": "Millî Eğitim Bakanlığı",
    "MYK": "Mesleki Yeterlilik Kurumu",
    "CBK": "Cumhurbaşkanlığı Kararnamesi",
    "KVKK": "Kişisel Verilerin Korunması Kanunu",
    "UBGT": "ulusal bayram ve genel tatil",
    "TİS": "toplu iş sözleşmesi",
    "SUT": "Sağlık Uygulama Tebliği",
    "SSİY": "Sosyal Sigorta İşlemleri Yönetmeliği",
    "SSYK": "Sosyal Sigorta Yüksek Sağlık Kurulu",
    "KEP": "kayıtlı elektronik posta",
    "KEP'le": "kayıtlı elektronik postayla",
    "ÇASMER": "çasmer",
    "ÇASGEM": "Çalışma ve Sosyal Güvenlik Eğitim ve Araştırma Merkezi",
    "MEK": "metil etil keton",
    "ÇASMER'den": "çasmerden",
    "ÇASMER'lerden": "çasmerlerden",
    "GAZİÖDM": "Gazi Üniversitesi Ölçme ve Değerlendirme Merkezi",
    "EKİPNET": "ekipnet",
    "BEKRA": "bekra",
    "BKÖP": "Büyük Kaza Önleme Politikası",
    "KETEM": "ketem",
    "UZEM": "uzem",
    "TÜRKAK": "türkak",
    "İŞKUR": "işkur",
    "İŞKUR'a": "işkura",
    "AFAD": "afad",
    "AFAD'a": "afada",
    "TİSK": "tisk",
    "TESK": "tesk",
    "TOBB": "Türkiye Odalar ve Borsalar Birliği",
    "MİT": "Millî İstihbarat Teşkilatı",
    "MİT'in": "Millî İstihbarat Teşkilatının",
    "OHAL": "olağanüstü hâl",
    "PUKÖ": "planla, uygula, kontrol et, önlem al",
    "KKD": "kişisel koruyucu donanım",
    "KKD'den": "kişisel koruyucu donanımdan",
    "KKD'ler": "kişisel koruyucu donanımlar",
    "KKD'lerin": "kişisel koruyucu donanımların",
    "GBF": "güvenlik bilgi formu",
    "SDS": "güvenlik bilgi formu",
    "MSDS": "malzeme güvenlik bilgi formu",
    "GBF/SDS": "güvenlik bilgi formu",
    "SEA": "Maddelerin ve Karışımların Sınıflandırılması, Etiketlenmesi ve Ambalajlanması",
    "CLP": "Sınıflandırma, Etiketleme ve Ambalajlama",
    "SEA/CLP": "Sınıflandırma, Etiketleme ve Ambalajlama",
    "CLP/GHS": "Küresel Uyumlaştırılmış Sınıflandırma ve Etiketleme Sistemi",
    "GHS": "Küresel Uyumlaştırılmış Sistem",
    "RÖS": "risk öncelik sayısı",
    "FMEA": "Hata Türleri ve Etkileri Analizi",
    "FTA": "hata ağacı analizi",
    "ETA": "olay ağacı analizi",
    "HAZOP": "hazop",
    "ATEX": "ateks",
    "ATEX'te": "atekste",
    "SFT": "solunum fonksiyon testi",
    "SFT'de": "solunum fonksiyon testinde",
    "GBİK": "gürültüye bağlı işitme kaybı",
    "GBİK'te": "gürültüye bağlı işitme kaybında",
    "KTS": "karpal tünel sendromu",
    "TSSB": "travma sonrası stres bozukluğu",
    "PTSD": "travma sonrası stres bozukluğu",
    "HAVS": "el kol titreşim sendromu",
    "ODTS": "organik toz toksik sendromu",
    "SBS": "hasta bina sendromu",
    "BRI": "bina ilişkili hastalık",
    "İKD": "irritan kontakt dermatit",
    "İKD'nin": "irritan kontakt dermatitin",
    "AKD": "alerjik kontakt dermatit",
    "AKD'nin": "alerjik kontakt dermatitin",
    "KİP": "kömür işçisi pnömokonyozu",
    "KİSH": "kas iskelet sistemi hastalığı",
    "PMF": "progresif masif fibrozis",
    "TOS": "torasik çıkış sendromu",
    "RADS": "reaktif hava yolu disfonksiyon sendromu",
    "OSAS": "obstrüktif uyku apne sendromu",
    "KOAH": "koah",
    "ARDS": "akut solunum sıkıntısı sendromu",
    "HBV": "hepatit B",
    "HCV": "hepatit C",
    "HCV-RNA": "hepatit C viral yükü",
    "HIV": "hiv",
    "HBIG": "hepatit B immünoglobulini",
    "HBsAg": "hepatit B yüzey antijeni",
    "HBeAg": "hepatit B e antijeni",
    "Anti-HBs": "anti hepatit B yüzey antikoru",
    "Anti-HBc": "anti hepatit B kor antikoru",
    "BCG": "verem aşısı",
    "KKK": "kızamık kızamıkçık kabakulak",
    "KKKA": "kırım kongo kanamalı ateşi",
    "TB": "tüberküloz",
    "TIG": "tetanoz immünoglobulini",
    "RIG": "kuduz immünoglobulini",
    "PEP": "temas sonrası profilaksi",
    "PrEP": "temas öncesi profilaksi",
    "ABY": "akut böbrek yetmezliği",
    "KAH": "koroner arter hastalığı",
    "AKS": "akut koroner sendrom",
    "AKŞ": "açlık kan şekeri",
    "OGTT": "oral glukoz tolerans testi",
    "DM": "diyabet",
    "HT": "hipertansiyon",
    "VKİ": "vücut kitle indeksi",
    "EKG": "elektrokardiyografi",
    "MR": "manyetik rezonans",
    "BT": "bilgisayarlı tomografi",
    "BT'de": "bilgisayarlı tomografide",
    "PA": "arka ön",
    "KBB": "kulak burun boğaz",
    "GİS": "gastrointestinal sistem",
    "SSS": "santral sinir sistemi",
    "VF": "ventriküler fibrilasyon",
    "LAP": "lenfadenopati",
    "GGK": "gaitada gizli kan",
    "OED": "otomatik eksternal defibrilatör",
    "CPR": "temel yaşam desteği",
    "CPAP": "sipap",
    "İV": "intravenöz",
    "İM": "intramüsküler",
    "IM": "intramüsküler",
    "IV": "intravenöz",
    "TWA": "zaman ağırlıklı ortalama",
    "STEL": "on beş dakikalık kısa süreli maruziyet sınırı",
    "TWA/STEL": "zaman ağırlıklı ortalama ve kısa süreli maruziyet sınırı",
    "TWA–STEL–Ceiling": "zaman ağırlıklı ortalama, kısa süreli maruziyet sınırı ve tavan değer",
    "TLV": "eşik sınır değer",
    "PEL": "izin verilen maruziyet sınırı",
    "REL": "önerilen maruziyet sınırı",
    "MAK": "maksimum konsantrasyon",
    "BEI": "biyolojik maruziyet indeksi",
    "IDLH": "yaşam ve sağlık için derhal tehlikeli düzey",
    "NOAEL": "gözlenen yan etki olmayan düzey",
    "LOAEL": "en düşük gözlenen yan etki düzeyi",
    "NOAEL/LOAEL": "gözlenen yan etki olmayan ve en düşük yan etki gözlenen düzey",
    "BMD": "kıyaslama dozu",
    "UF": "belirsizlik faktörü",
    "LEL": "alt patlama sınırı",
    "UEL": "üst patlama sınırı",
    "WBGT": "ıslak hazne küre sıcaklığı",
    "PMV": "tahmini ortalama oy",
    "PPD": "pozitif prediktif değer",
    "NPD": "negatif prediktif değer",
    "PPD/NPD": "pozitif ve negatif prediktif değer",
    "SNR": "tek sayı gürültü azaltma değeri",
    "NRR": "gürültü azaltma oranı",
    "SNR/NRR": "gürültü azaltma değerleri",
    "RWL": "önerilen ağırlık sınırı",
    "LI": "kaldırma indeksi",
    "RWL/LI": "önerilen ağırlık sınırı ve kaldırma indeksi",
    "Yük/RWL": "yük bölü önerilen ağırlık sınırı",
    "ALA": "aminolevülinik asit",
    "ALA-D": "aminolevülinik asit dehidrataz",
    "ZPP": "çinko protoporfirin",
    "FEP": "serbest eritrosit protoporfirini",
    "TTCA": "tiyotiazolidin karboksilik asit",
    "TTCA'dır": "tiyotiazolidin karboksilik asittir",
    "TCE": "trikloroetilen",
    "PCE": "perkloroetilen",
    "TCE/PCE": "trikloroetilen ve perkloroetilen",
    "VCM": "vinil klorür monomeri",
    "PVC": "polivinil klorür",
    "PTFE": "teflon",
    "PCB": "poliklorlu bifenil",
    "PAH": "polisiklik aromatik hidrokarbon",
    "DBCP": "dibromokloropropan",
    "DBCP'dir": "dibromokloropropandır",
    "DMF": "dimetilformamid",
    "DMSA": "dimerkaptosüksinik asit",
    "DMPS": "dimerkaptopropan sülfonat",
    "BAL": "dimerkaprol",
    "PAM": "pralidoksim",
    "2-PAM": "iki pralidoksim",
    "EDTA": "etilendiamin tetraasetik asit",
    "EDTA'dan": "etilendiamin tetraasetik asitten",
    "PEG": "polietilen glikol",
    "TNT": "trinitrotoluen",
    "DDT": "diklorodifeniltrikloroetan",
    "CFC": "kloroflorokarbon",
    "LPG": "sıvılaştırılmış petrol gazı",
    "KKT": "kuru kimyevi toz",
    "KKT/CO₂": "kuru kimyevi toz veya karbon dioksit",
    "AC": "alternatif akım",
    "DC": "doğru akım",
    "DC'den": "doğru akımdan",
    "UV": "ultraviyole",
    "IR": "kızılötesi",
    "IR/UV": "kızılötesi ve ultraviyole",
    "RF": "radyo frekansı",
    "ELF": "çok düşük frekanslı",
    "OR": "odds oranı",
    "RR": "rölatif risk",
    "RR/OR": "rölatif risk ve odds oranı",
    "AR": "atfedilen risk",
    "AR%": "atfedilen risk yüzdesi",
    "PAR%": "toplum atfedilen risk yüzdesi",
    "ARR": "mutlak risk azalması",
    "NNT": "tedavi edilmesi gereken hasta sayısı",
    "SMR": "standart ölüm oranı",
    "PMR": "orantılı ölüm oranı",
    "SD": "standart sapma",
    "SE": "standart hata",
    "VK": "varyasyon katsayısı",
    "IQR": "çeyrekler arası aralık",
    "GA": "güven aralığı",
    "RKÇ": "randomize kontrollü çalışma",
    "ROC": "alıcı işletim karakteristiği",
    "AUC": "eğri altı alan",
    "LR+": "pozitif olabilirlik oranı",
    "LR−": "negatif olabilirlik oranı",
    "GP": "gerçek pozitif",
    "GN": "gerçek negatif",
    "YP": "yalancı pozitif",
    "YN": "yalancı negatif",
    "HWE": "sağlıklı işçi etkisi",
    "WHO": "Dünya Sağlık Örgütü",
    "DSÖ": "Dünya Sağlık Örgütü",
    "BM": "Birleşmiş Milletler",
    "AB": "Avrupa Birliği",
    "ABD": "Amerika Birleşmiş Devletleri",
    "ABD'de": "Amerika Birleşmiş Devletlerinde",
    "ABD'deki": "Amerika Birleşmiş Devletlerindeki",
    "ILO": "Uluslararası Çalışma Örgütü",
    "ILO'nun": "Uluslararası Çalışma Örgütünün",
    "ILO'ya": "Uluslararası Çalışma Örgütüne",
    "ILO'yu": "Uluslararası Çalışma Örgütünü",
    "ICOH": "Uluslararası İş Sağlığı Komisyonu",
    "ICLS": "Uluslararası Çalışma İstatistikçileri Konferansı",
    "IARC": "Uluslararası Kanser Araştırmaları Ajansı",
    "CDC": "si di si",
    "CDC'nin": "si di sinin",
    "ÇSGB'nin": "Çalışma ve Sosyal Güvenlik Bakanlığının",
    "ATS": "a te se",
    "ERS": "e re se",
    "GINA": "cina",
    "GOLD": "gold",
    "NIOSH": "nayoş",
    "OSHA": "oşa",
    "EU-OSHA": "Avrupa İş Sağlığı ve Güvenliği Ajansı",
    "ACGIH": "Amerikan Endüstriyel Hijyenistler Konferansı",
    "ACGIH'de": "Amerikan Endüstriyel Hijyenistler Konferansında",
    "ICRP": "Uluslararası Radyolojik Korunma Komisyonu",
    "ICRP-118": "Uluslararası Radyolojik Korunma Komisyonu yüz on sekiz",
    "ICD": "Uluslararası Hastalık Sınıflandırması",
    "DSM-5": "Ruhsal Bozuklukların Tanısal El Kitabı beş",
    "DSM-5'te": "Ruhsal Bozuklukların Tanısal El Kitabı beşte",
    "ISO": "iso",
    "ISO/IEC": "iso ve i e ce",
    "OHSAS": "ohsas",
    "TS": "Türk Standardı",
    "EN": "Avrupa Standardı",
    "CE": "Avrupa uygunluk işareti",
    "ADR": "Karayoluyla Tehlikeli Yük Taşımacılığı",
    "RID": "Demiryoluyla Tehlikeli Yük Taşımacılığı",
    "IMDG": "Denizyoluyla Tehlikeli Yük Taşımacılığı",
    "ADR/RID/IMDG": "karayolu, demiryolu ve denizyolu tehlikeli yük taşımacılığı",
    "ATS/ERS": "Amerikan Toraks Derneği ve Avrupa Solunum Derneği",
    "ATS/ERS'de": "Amerikan Toraks Derneği ve Avrupa Solunum Derneğinde",
    "ATLS": "İleri Travma Yaşam Desteği",
    "ERC": "Avrupa Resüsitasyon Konseyi",
    "AHA": "Amerikan Kalp Cemiyeti",
    "TCCC": "Taktik Muharebe Yaralı Bakımı",
    "ATLS/ERC/TCCC": "İleri Travma Yaşam Desteği, Avrupa Resüsitasyon Konseyi ve Taktik Yaralı Bakımı",
    "EOFE": "ekspirasyon sonu platosu",
    "EOFE/plato": "ekspirasyon sonu platosu",
    "plato/EOFE": "plato ve ekspirasyon sonu",
    "BSL-3": "biyogüvenlik seviye üç",
    "BSL-4": "biyogüvenlik seviye dört",
    "BSL-1–BSL-4": "biyogüvenlik seviye bir ila dört",
    "FFP1": "birinci sınıf filtreli yüz maskesi",
    "FFP2": "ikinci sınıf filtreli yüz maskesi",
    "FFP3": "üçüncü sınıf filtreli yüz maskesi",
    "N95/FFP2–FFP3": "en doksan beş ile ikinci ve üçüncü sınıf filtreli yüz maskeleri",
    "Hg-P3": "cıva ve üçüncü sınıf partikül",
    "NO-P3": "azot oksit ve üçüncü sınıf partikül",
    "SARS-CoV-2": "sars kov iki",
    "HPV-DNA": "insan papilloma virüsü testi",
    "HPV-DNA/Pap-smear": "insan papilloma virüsü testi ve pap simir",
    "Pap-smear": "pap simir",
    "DNA'yı": "deoksiribonükleik asidi",
    "RNA": "ribonükleik asit",
    "CYP450": "sitokrom dört yüz elli",
    "CYP2E1": "sitokrom iki E bir",
    "AChE": "asetilkolinesteraz",
    "AChE'yi": "asetilkolinesterazı",
    "NTE": "nöropati hedef esteraz",
    "G6PD": "glukoz altı fosfat dehidrogenaz",
    "AMS": "akut dağ hastalığı",
    "HAPE": "yüksek irtifa akciğer ödemi",
    "HACE": "yüksek irtifa beyin ödemi",
    "HACE'de": "yüksek irtifa beyin ödeminde",
    "ARS": "akut radyasyon sendromu",
    "AML": "akut miyeloid lösemi",
    "AML'ye": "akut miyeloid lösemiye",
    "CMR": "kanserojen, mutajen ve üreme toksik",
    "ESD": "elektrostatik deşarj",
    "ACH": "saatlik hava değişim sayısı",
    "JDC": "iş talep kontrol",
    "ERI": "çaba ödül dengesizliği",
    "MÖ": "milattan önce",
    "1/2": "ikide bir",
    "1/2'si": "ikide biri",
    "2/3": "üçte iki",
    "2/3'ü": "üçte ikisi",
    "2/3'üne": "üçte ikisine",
    "3/4": "dörtte üç",
    "1/3": "üçte bir",
    "1/3'e": "üçte bire",
    "1/3'ünün": "üçte birinin",
    "1/4'e": "dörtte bire",
    "3/10": "onda üç",
    "3/10'u": "onda üçü",
    "3/10'una": "onda üçüne",
    "1/20–3/10": "yirmide bir ila onda üç",
    "5×5": "beşe beş",
    "2×2": "ikiye iki",
    "30:2": "otuza iki",
    "1:4": "bire dört",
    "1:29:300": "bire yirmi dokuz üç yüz",
    "1:10:30:600": "bire on otuz altı yüz",
    "8+16=24": "sekiz artı on altı eşittir yirmi dört",
    "10+16=26": "on artı on altı eşittir yirmi altı",
    "8+16": "sekiz artı on altı",
    "45+15": "kırk beş artı on beş",
    "%50+1": "yüzde elli artı bir",
    "10/(%SiO₂+2)": "on bölü yüzde silisyum dioksit artı iki",
    "1-3-5": "bir, üç ve beş",
    "1–3–5": "bir, üç ve beş",
    "2-4-6": "iki, dört ve altı",
    "2–4–6": "iki, dört ve altı",
    "1-2-3": "bir, iki ve üç",
    "1–2–3": "bir, iki ve üç",
    "5-10-15": "beş, on ve on beş",
    "5–10–15": "beş, on ve on beş",
    "10-20-40": "on, yirmi ve kırk",
    "10–20–40": "on, yirmi ve kırk",
    "10-15-20": "on, on beş ve yirmi",
    "10–15–20": "on, on beş ve yirmi",
    "30-40-50": "otuz, kırk ve elli",
    "30–40–50": "otuz, kırk ve elli",
    "8-12-16": "sekiz, on iki ve on altı",
    "8–12–16": "sekiz, on iki ve on altı",
    "3-2-1": "üç, iki ve bir",
    "3–2–1": "üç, iki ve bir",
    "80-85-87": "seksen, seksen beş ve seksen yedi",
    "80–85–87": "seksen, seksen beş ve seksen yedi",
    "2000-1000-750": "iki bin, bin ve yedi yüz elli",
    "2000–1000–750": "iki bin, bin ve yedi yüz elli",
    "0-1-2": "sıfır, bir ve iki",
    "20-21-22": "yirmi, yirmi bir ve yirmi iki",
    "7-6-5-4": "yedi, altı, beş ve dört",
    "7–6–5–4": "yedi, altı, beş ve dört",
    "0-3-7-14.": "sıfır, üç, yedi ve on dördüncü",
    "0–3–7–14.": "sıfır, üç, yedi ve on dördüncü",
    "0-1-6.": "sıfır, bir ve altıncı",
    "0–1–6.": "sıfır, bir ve altıncı",
    "p/q/r": "P, ku ve R",
    "s/t/u": "S, T ve U",
    "A/B/C": "A, B ve C",
    "A–E": "A dan E ye",
    "A–F": "A dan F ye",
    "S1–S5": "S bir ila S beş",
    "C8–T1": "servikal sekiz torakal bir",
    "L4-L5": "lomber dört beş",
    "L4–L5": "lomber dört beş",
    "L5-S1": "lomber beş sakral bir",
    "L5–S1": "lomber beş sakral bir",
    "t,t-MA": "trans trans mukonik asit",
    "t,t-mukonik": "trans trans mukonik",
    "S-PMA": "fenilmerkaptürik asit",
    "o-krezol": "orto krezol",
    "n-hekzan": "en hekzan",
    "n-Hekzan": "en hekzan",
    "n-hekzanın": "en hekzanın",
    "p-tersiyer": "para tersiyer",
    "MnBK": "metil en bütil keton",
    "ör.": "örneğin",
    "vb.": "ve benzeri",
    "vs.": "ile",
    "dâhil": "dahil",
    "Dâhil": "Dahil",
    "dâhildir": "dahildir",
    "dâhilî": "dahili",
    "Dâhili": "Dahili",
    "Dâhilî": "Dahili",
    "HbA1c": "hemoglobin A bir C",
    "HbCO": "karboksihemoglobin",
    "SpO₂": "oksijen satürasyonu",
    "IgE": "immünoglobulin E",
    "IgG": "immünoglobulin G",
    "IgM": "immünoglobulin M",
    "Tnw": "doğal yaş termometre",
    "Tnwb": "doğal yaş termometre",
    "Tg": "küre sıcaklığı",
    "Ta": "kuru termometre",
    "P_peak": "tepe ses basıncı",
    "Ppeak": "tepe ses basıncı",
    "LEX,8s": "sekiz saatlik gürültü maruziyet düzeyi",
    "LEX,8saat": "sekiz saatlik gürültü maruziyet düzeyi",
    "L_EX,8saat": "sekiz saatlik gürültü maruziyet düzeyi",
    "Lₑₓ,₈ₛₐₐₜ": "sekiz saatlik gürültü maruziyet düzeyi",
    "H224": "H iki yüz yirmi dört",
    "H225": "H iki yüz yirmi beş",
    "H226": "H iki yüz yirmi altı",
    "H2xx": "H iki yüz serisi",
    "H3xx": "H üç yüz serisi",
    "H4xx": "H dört yüz serisi",
    "B1": "B bir",
    "B-1": "B bir",
    "B2": "B iki",
    "B-2": "B iki",
    "S1": "S bir",
    "S2": "S iki",
    "S3": "S üç",
    "S4": "S dört",
    "S5": "S beş",
    "P1": "P bir",
    "P2": "P iki",
    "P3": "P üç",
    "T1": "T bir",
    "T2": "T iki",
    "2A": "iki A",
    "2B": "iki B",
    "2A/2B": "iki A ve iki B",
    "BeLPT": "berilyum lenfosit proliferasyon testi",
    "DUMBBELS": "dumbels",
    "SLUDGE": "slac",
    "DUMBBELS/SLUDGE": "dumbels ve slac",
    "SnNout": "taramada yüksek duyarlılık kuralı",
    "SpPin": "doğrulamada yüksek özgüllük kuralı",
    "EX": "patlama korumalı",
    "AX": "düşük kaynama noktalı organik buhar",
    "CMV": "sitomegalovirüs",
    "DAA": "doğrudan etkili antiviral",
    "EAH": "eğitim ve araştırma hastaneleri",
    "HP": "hipersensitivite pnömonisi",
    "IHR": "uluslararası sağlık tüzüğü",
    "IHR-2005": "iki bin beş uluslararası sağlık tüzüğü",
    "KOO": "birikimli travma bozukluğu",
    "MMA": "örtülü elektrot ark kaynağı",
    "MIG": "gazaltı ark kaynağı",
    "OPIDN": "organofosfat ilişkili gecikmiş polinöropati",
    "OPV": "oral çocuk felci aşısı",
    "TCA": "trikloroasetik asit",
    "TTS": "geçici eşik kayması",
    "BOELV": "bağlayıcı mesleki maruziyet sınır değeri",
    "IOELV": "gösterge mesleki maruziyet sınır değeri",
    "HM": "yatay çarpan",
    "VM": "dikey çarpan",
    "DM": "mesafe çarpanı",
    "AM": "asimetri çarpanı",
    "FM": "frekans çarpanı",
    "CM": "kavrama çarpanı",
    "GABA": "gama aminobütirik asit",
    "HDL": "yüksek yoğunluklu lipoprotein",
    "HEPA": "hepa",
    "NACE": "nace",
    "ALARA": "alara",
    "ALARA'dır": "alaradır",
    "ALO": "alo",
    "ANOVA": "varyans analizi",
    "FAST": "fast",
    "START": "start",
    "RULA": "rula",
    "REBA": "reba",
    "OWAS": "ovas",
    "SARS": "sars",
    "SB": "Sağlık Bakanlığı",
    "SI": "uluslararası birim sistemi",
    "WC": "tungsten karbür",
    "MH": "meslek hastalığı",
    "MH'de": "meslek hastalığında",
    "İK": "insan kaynakları",
    "LLN": "normalin alt sınırı",
    "LLN'nin": "normalin alt sınırının",
    "Pb": "kurşun",
    "Hg": "cıva",
    "Cd": "kadmiyum",
    "Mn": "manganez",
    "As": "arsenik",
    "Cr": "krom",
    "Fe": "demir",
    "Sn": "kalay",
    "Ba": "baryum",
    "Co": "kobalt",
    "Ni": "nikel",
    "Tl": "talyum",
    "He": "helyum",
    "Ar": "argon",
    "√n": "karekök en",
    "√n'dir": "karekök endir",
    "112": "yüz on iki",
    "114": "yüz on dört",
    "170": "yüz yetmiş",
    "171": "yüz yetmiş bir",
    "1111": "bir bir bir bir",
    "2222": "iki iki iki iki",
    "3333": "üç üç üç üç",
    "I": "bir",
    "II": "iki",
    "III": "üç",
    "IV": "dört",
    "V": "beş",
    "VI": "altı",
    "VI'nın": "altının",
    "VI'ya": "altıya",
    "V.": "beşinci",
}

# Phonetic Lexicon for Medical Eponyms, Bacterial Species & Foreign Terms
# (Not deduplicated as acronyms; always pronounced with authentic Turkish academic phonetics)
PHONETIC_LOANWORD_MAP = {
    "Adson/Roos": "adson ve rus",
    "Adson": "adson",
    "Roos": "rus",
    "Anderson": "andersın",
    "Krathwohl": "kratvol",
    "Austin": "ostin",
    "Beauchamp": "boşamp",
    "Childress": "çildres",
    "Childress'ın": "çildresın",
    "Becquerel": "bekerel",
    "Benchmark": "bençmark",
    "Dose": "doz",
    "Bloom": "blum",
    "Bow-Tie": "bov tay",
    "Bradley": "bredli",
    "Burnout": "börnaut",
    "burnout": "börnaut",
    "Christina": "kristina",
    "Maslach": "maslah",
    "Fine-Kinney": "fayn kini",
    "Finkelstein": "finkelştayn",
    "Fisher": "fişer",
    "Gauss": "gaus",
    "Hawkins": "hokins",
    "Neer": "niir",
    "Neer/Hawkins": "niir ve hokins",
    "Hawthorne": "hotorn",
    "Heimlich": "haymlih",
    "Heinrich": "haynrih",
    "Heinrich'in": "haynrihin",
    "Ishikawa": "işikava",
    "Karoshi": "karoşi",
    "Knowles": "novls",
    "Malcolm": "malkolm",
    "Kruskal-Wallis": "kruskal valis",
    "Lanthony": "lantoni",
    "Lasègue": "lazeg",
    "Mann-Whitney": "man vitni",
    "Mees": "miiz",
    "Ottawa": "ottava",
    "Paracelsus": "paraselsus",
    "Pearson": "pirsın",
    "Phalen": "falen",
    "Tinel": "tinel",
    "Phalen/Tinel": "falen ve tinel",
    "Phossy": "fozi",
    "jaw": "cov",
    "Pott": "pot",
    "Pott'un": "potun",
    "Quervain": "kerven",
    "Raleigh": "rali",
    "Ramazzini": "ramazzini",
    "Raynaud": "reyno",
    "Reason": "rizın",
    "Reason'ın": "rizının",
    "Schilling": "şiling",
    "Shaver": "şeyvır",
    "Siegrist": "zigrist",
    "Siegrist'in": "zigristin",
    "Snook": "snuk",
    "Spearman": "spirman",
    "Wallace": "volıs",
    "Weil": "vayl",
    "Whys": "vays",
    "Wilcoxon": "vilkokson",
    "William": "vilyım",
    "Wilson": "vilsın",
    "Wilson-Jungner": "vilsın yungner",
    "Wright": "rayt",
    "Bacillus": "basillus",
    "anthracis": "antrasis",
    "cereus": "sereus",
    "cereus'u": "sereusu",
    "Brucella": "brusella",
    "melitensis": "melitensis",
    "abortus": "abortus",
    "Chlamydia": "klamidya",
    "psittaci": "psittasi",
    "Clostridium": "klostridyum",
    "botulinum": "botulinum",
    "tetani": "tetani",
    "Coxiella": "koksiyella",
    "burnetii": "börneti",
    "Echinococcus": "ekinokokus",
    "granulosus": "granülozus",
    "Erysipelothrix": "erizipelotriks",
    "rhusiopathiae": "ruziyopatiye",
    "Escherichia": "eşerişya",
    "Francisella": "fransisella",
    "tularensis": "tularensis",
    "Histoplasma": "histoplazma",
    "capsulatum": "kapsulatum",
    "Legionella": "lejyonella",
    "pneumophila": "pnömofila",
    "Mycobacterium": "mikobakteriyum",
    "tuberculosis": "tüberkülozis",
    "Penicillium": "penisilyum",
    "casei": "kazei",
    "Saccharopolyspora": "sakkaropolispora",
    "rectivirgula": "rektivirgula",
    "Aspergillus": "asperjillus",
    "clavatus": "klavatus",
    "Salmonella": "salmonella",
    "Shigella": "şigella",
    "Staphylococcus": "stafilokokus",
    "aureus": "aureus",
    "absenteeism": "absentizm",
    "presenteeism": "presentizm",
    "cock-walk": "kok volk",
    "confounder": "konfaundır",
    "degreaser's": "digrizırs",
    "flush": "flaş",
    "eggshell": "egşel",
    "beat": "biit",
    "elbow": "elbov",
    "knee": "nii",
    "flash": "fleş",
    "point": "point",
    "frostbite": "frostbayt",
    "glare": "gleyr",
    "heat": "hiit",
    "stroke": "strok",
    "knockdown": "nokdaun",
    "lead-time": "liid taym",
    "length-time": "lengt taym",
    "bias": "bayas",
    "patch": "peç",
    "potroom": "potrum",
    "shaggy": "şegi",
    "heart": "hart",
    "shake": "şeyk",
    "top-down": "top davn",
    "trench": "trenç",
    "foot": "fut",
    "wrist": "rist",
    "drop": "drop",
    "work-related": "vörk rileyted",
    "diseases": "dizizıs",
    "popcorn": "popkorn",
    "lung": "lang",
    "mobbing": "mobing",
    "overdiagnosis": "ovırdayagnozis",
    "non-responder": "non rispondır",
    "recall": "rikol",
    "temporality": "temporaliti",
    "aging": "eycing",
    "air-bone": "eyr bon",
    "gap": "gep",
    "bends": "bends",
    "chrome": "krom",
    "holes": "hols",
    "ecological": "ekolocikal",
    "fallacy": "falasi",
    "health": "helth",
    "Health": "helth",
    "promotion": "promoşın",
    "iso-strain": "izostreyn",
    "manganese": "manganez",
    "madness": "mednıs",
    "Green": "griin",
    "Tobacco": "tobako",
    "Sickness": "siknıs",
    "Healthy": "helti",
    "Worker": "vörkır",
    "Effect": "efekt",
    "Effort–Reward": "efort rivord",
    "Imbalance": "imbalans",
    "Job": "cab",
    "Demand–Control": "dimend kontrol",
    "Immediately": "imidiıtli",
    "Dangerous": "deyncırıs",
    "Life": "layf",
    "Odds": "ods",
    "Ratio": "reyşiyo",
    "Generative": "cenerativ",
    "Zone": "zon",
    "Workshop": "vörkşop",
    "Power": "pavır",
    "Low": "lov",
    "Wet": "vet",
    "Achievable": "eçivıbıl",
    "Reasonably": "rizınıbli",
    "Precautionary": "prikoşineri",
}

ROMAN_VAL = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7, "VIII": 8}

MONTHS_TR = {
    "01": "Ocak", "02": "Şubat", "03": "Mart", "04": "Nisan",
    "05": "Mayıs", "06": "Haziran", "07": "Temmuz", "08": "Ağustos",
    "09": "Eylül", "10": "Ekim", "11": "Kasım", "12": "Aralık",
}


def apply_turkish_g2p_fixes(word: str) -> str:
    """Fix specific Turkish neural G2P quirks (e.g. 'triyaj' -> 'triaj', 'ilkyardım' -> 'ilk yardım')."""
    # 1. 'triyaj' is mispronounced as 'tiriyav' by Azure Turkish G2P; 'triaj' produces exact 'tri-yaj'
    word = re.sub(r"([Tt])riyaj", r"\1riaj", word)
    # 2. 'ilkyardım' compound stress is much more natural as two words 'ilk yardım'
    word = re.sub(r"İlkyardım", "İlk yardım", word)
    word = re.sub(r"ilkyardım", "ilk yardım", word)
    return word


def expand_article(clean: str) -> str | None:
    """Expand m.15/3, m.17/1-ç, m.90/son, Ek-1, EK-III, etc."""
    m = re.fullmatch(r"m\.(\d+)(?:'[a-zçğıöşü]+)?", clean, re.IGNORECASE)
    if m:
        return f"madde {int_to_tr(int(m.group(1)))}"
    m = re.fullmatch(r"m\.(\d+)–(\d+)", clean, re.IGNORECASE)
    if m:
        return f"madde {int_to_tr(int(m.group(1)))} ve {int_to_tr(int(m.group(2)))}"
    m = re.fullmatch(r"m\.(\d+)\.(\d+)(?:'[a-zçğıöşü]+)?", clean, re.IGNORECASE)
    if m:
        return f"madde {int_to_tr(int(m.group(1)))} nokta {int_to_tr(int(m.group(2)))}"
    m = re.fullmatch(r"m\.(\d+)/(\d+)(?:-([a-zçğıöşü0-9-]+))?(?:'[a-zçğıöşü]+)?", clean, re.IGNORECASE)
    if m:
        base = f"madde {int_to_tr(int(m.group(1)))} fıkra {int_to_tr(int(m.group(2)))}"
        if m.group(3):
            sub = m.group(3).replace("-", " ")
            base += f" {sub}"
        return base
    m = re.fullmatch(r"m\.(\d+)/(I{1,3}|IV|V)(?:–(I{1,3}|IV|V))?(?:-([a-zçğıöşü]))?(?:'[a-zçğıöşü]+)?", clean)
    if m:
        r1 = int_to_tr(ROMAN_VAL.get(m.group(2), 1))
        base = f"madde {int_to_tr(int(m.group(1)))} bent {r1}"
        if m.group(3):
            r2 = int_to_tr(ROMAN_VAL.get(m.group(3), 3))
            base += f" ila {r2}"
        if m.group(4):
            base += f" {m.group(4)}"
        return base
    m = re.fullmatch(r"m\.(\d+)/([a-zçğıöşü]+)(?:'[a-zçğıöşü]+)?", clean, re.IGNORECASE)
    if m:
        return f"madde {int_to_tr(int(m.group(1)))} {m.group(2)}"
    m = re.fullmatch(r"Ek-(\d+)(?:'[a-zçğıöşü]+)?", clean, re.IGNORECASE)
    if m:
        return f"Ek {int_to_tr(int(m.group(1)))}"
    m = re.fullmatch(r"EK-(I{1,3}|IV|V)", clean)
    if m:
        return f"Ek {int_to_tr(ROMAN_VAL.get(m.group(1), 1))}"
    return None


def ablative(number: str) -> str:
    vowel = re.findall(r"[aeıioöuü]", number)[-1]
    starts_with_t = number.endswith(tuple("çfhkpsşt"))
    vowel_suffix = "an" if vowel in "aıou" else "en"
    return number + ("t" if starts_with_t else "d") + vowel_suffix


def expand_clean_token(clean: str, next_clean: str = "") -> str:
    """Convert a stripped token (without outer punctuation) into pure Turkish words."""
    if not clean:
        return ""

    # 1. Direct lookup in exact domain or phonetic loanword maps
    if clean in EXACT_TOKEN_MAP:
        return EXACT_TOKEN_MAP[clean]
    if clean in PHONETIC_LOANWORD_MAP:
        return PHONETIC_LOANWORD_MAP[clean]

    # Indicators such as p<0,05 and CPK≥1.000 must keep their operator in speech.
    relation = re.fullmatch(r"([a-zA-ZçğıöşüÇĞİÖŞÜ]+)([=<>≤≥])(\d+(?:\.\d{3})*(?:,\d+)?)", clean)
    if relation:
        indicator, operator, value = relation.groups()
        condition = {
            "<": "küçüktür", ">": "büyüktür", "=": "eşittir",
            "≤": "veya altındadır", "≥": "veya üzerindedir",
        }[operator]
        number = num_str_to_tr(value)
        if operator in {"<", ">"}:
            number = ablative(number)
        return f"{'pe değeri' if indicator == 'p' else expand_clean_token(indicator)} {number} {condition}"

    insurance_class = re.fullmatch(r"4/([abc])(?:'([a-zçğıöşü]+))?", clean)
    if insurance_class:
        letter, suffix = insurance_class.groups()
        return f"dört {dict(a='a', b='be', c='ce')[letter]}{suffix or ''}"

    # 2. Legal article / Ek lookup
    art = expand_article(clean)
    if art:
        return art

    # 3. Date DD.MM.YYYY (e.g. 08.09.1999, 20.10.2023)
    m = re.fullmatch(r"(\d{2})\.(\d{2})\.(\d{4})", clean)
    if m:
        d, mo, y = int(m.group(1)), m.group(2), int(m.group(3))
        m_name = MONTHS_TR.get(mo, int_to_tr(int(mo)))
        return f"{int_to_tr(d)} {m_name} {int_to_tr(y)}"

    # 4. Clock range or time (20.00–06.00, 20:00-06:00, 06.00'ya, 14:15)
    m = re.fullmatch(r"(\d{2})[.:]00[–-](\d{2})[.:]00", clean)
    if m:
        return f"saat {int_to_tr(int(m.group(1)))} ile {int_to_tr(int(m.group(2)))}"
    m = re.fullmatch(r"(\d{2})[.:](\d{2})(?:'([a-zçğıöşü]+))?", clean)
    if m:
        h, mins, suf = int(m.group(1)), int(m.group(2)), m.group(3) or ""
        if mins == 0:
            w = int_to_tr(h)
            return w + suf
        return f"{int_to_tr(h)} {int_to_tr(mins)}"

    # 5. Comparison + Percentage (≥%80, <%70, >%2, <%19,5, ~%33)
    m = re.fullmatch(r"(≥|≤|<|>|~)%(\d+(?:,\d+)?)(?:[–-]%?(\d+(?:,\d+)?))?(?:'([a-zçğıöşü]+))?", clean)
    if m:
        op, n1, n2, suf = m.group(1), m.group(2), m.group(3), m.group(4) or ""
        w1 = num_str_to_tr(n1)
        if n2:
            w1 = f"{w1} ila {num_str_to_tr(n2)}"
        if op == "≥":
            return f"en az yüzde {w1}{suf}"
        if op == "≤":
            return f"en fazla yüzde {w1}{suf}"
        if op == "<":
            return f"yüzde {w1} değerinin altında"
        if op == ">":
            return f"yüzde {w1} değerinin üzerinde"
        if op == "~":
            return f"yaklaşık yüzde {w1}{suf}"

    # 6. Percentage or Percentage Range (%50, %19,5–%23,5, %4,4–5, %68'i, %90'dan)
    m = re.fullmatch(r"%(\d+(?:,\d+)?)(?:[–-]%?(\d+(?:,\d+)?))?(?:'([a-zçğıöşü]+))?", clean)
    if m:
        n1, n2, suf = m.group(1), m.group(2), m.group(3) or ""
        w1 = num_str_to_tr(n1)
        if n2:
            w2 = num_str_to_tr(n2)
            return f"yüzde {w1} ila {w2}{suf}"
        return f"yüzde {w1}{suf}"

    # 7. Comparison + Number (≥150, ≤0,025, <23, >1.000, >40,5, ±1, +3, +4)
    m = re.fullmatch(r"(≥|≤|<|>|±|\+|~)(\d+(?:\.\d{3})*(?:,\d+)?)(?:[–-](\d+(?:,\d+)?))?(?:'([a-zçğıöşü]+))?", clean)
    if m:
        op, n1, n2, suf = m.group(1), m.group(2), m.group(3), m.group(4) or ""
        w1 = num_str_to_tr(n1)
        if n2:
            w1 = f"{w1} ila {num_str_to_tr(n2)}"
        if op == "≥":
            return f"en az {w1}{suf}"
        if op == "≤":
            return f"en fazla {w1}{suf}"
        if op == "<":
            return f"{ablative(w1)} az"
        if op == ">":
            return f"{ablative(w1)} fazla"
        if op == "±":
            return f"artı eksi {w1}{suf}"
        if op == "+":
            return f"artı {w1}{suf}"
        if op == "~":
            return f"yaklaşık {w1}{suf}"

    # 8. Number + plus sign (50+, 250+, 301+, 2001+, 3+)
    m = re.fullmatch(r"(\d+)\+(?:'([a-zçğıöşü]+))?", clean)
    if m:
        return f"{int_to_tr(int(m.group(1)))} ve üzeri"

    # 9. Ordinal number with dot (1., 2., 7., 15., 22.)
    m = re.fullmatch(r"(\d+)\.", clean)
    if m:
        n = int(m.group(1))
        if n in ORDINAL_MAP:
            return ORDINAL_MAP[n]
        return int_to_tr(n)

    # 10. Number range (40–69, 15–20, 0,1–5,0, 1–6, 0–364)
    m = re.fullmatch(r"(\d+(?:,\d+)?)[–-](\d+(?:,\d+)?)(?:'([a-zçğıöşü]+))?", clean)
    if m:
        w1 = num_str_to_tr(m.group(1))
        w2 = num_str_to_tr(m.group(2))
        suf = m.group(3) or ""
        return f"{w1} ila {w2}{suf}"

    # 11. Slash number pair (20/100, 50/100, 70/40, 2,5/5, 0,5/1,15, 2/10, 7/35, 8/40)
    m = re.fullmatch(r"(\d+(?:,\d+)?)/(\d+(?:,\d+)?)(?:'([a-zçğıöşü]+))?", clean)
    if m:
        w1 = num_str_to_tr(m.group(1))
        w2 = num_str_to_tr(m.group(2))
        suf = m.group(3) or ""
        if m.group(1) in {"0", "1", "2", "3"} and m.group(2) in {"0", "1", "2", "3"}:
            return f"{w1} bölü {w2}{suf}"
        return f"{w1} ve {w2}{suf}"

    # 12. Pure number or decimal with optional Turkish suffix (6331, 0,075, 1946'da, 3'er, 4000'den)
    m = re.fullmatch(r"(\d+(?:\.\d{3})*(?:,\d+)?)(?:'([a-zçğıöşü]+))?", clean)
    if m:
        w = num_str_to_tr(m.group(1))
        suf = m.group(2) or ""
        if suf:
            if w.endswith("dört") and suf[0] in "aeıioöuü":
                w = w[:-1] + "d"
            return w + suf
        return w

    # 13. Multiplication like ×1.000, ×100
    m = re.fullmatch(r"×(\d+(?:\.\d{3})*)", clean)
    if m:
        return f"çarpı {num_str_to_tr(m.group(1))}"

    # 14. Word with apostrophe suffix where base is in EXACT_TOKEN_MAP or PHONETIC_LOANWORD_MAP
    if "'" in clean or "’" in clean:
        norm_ap = clean.replace("’", "'")
        if norm_ap in EXACT_TOKEN_MAP:
            return EXACT_TOKEN_MAP[norm_ap]
        if norm_ap in PHONETIC_LOANWORD_MAP:
            return PHONETIC_LOANWORD_MAP[norm_ap]
        base, suf = norm_ap.split("'", 1)
        if base in EXACT_TOKEN_MAP:
            return EXACT_TOKEN_MAP[base] + suf
        if base in PHONETIC_LOANWORD_MAP:
            return PHONETIC_LOANWORD_MAP[base] + suf

    # 15. Slash word pair (e.g. kadın/erkek, tanı/tedavi, işveren/vekil)
    if "/" in clean:
        parts = [expand_clean_token(p) for p in clean.split("/") if p]
        unit = re.match(r"^(?:µg|μg|mg|g|kg|ng|mL|L|mSv|mGy|lif|km|m³|m²)/", clean)
        return (" bölü " if unit else " veya ").join(parts)

    # 16. En-dash or hyphen word pair (e.g. baş-boyun, el-kol, sarı-siyah)
    if "–" in clean or "-" in clean:
        sep = "–" if "–" in clean else "-"
        parts = [expand_clean_token(p) for p in clean.split(sep) if p]
        return " ".join(parts)

    # 17. Apply Turkish G2P fixes and fallback cleanup
    fixed = apply_turkish_g2p_fixes(clean)
    sub_map = str.maketrans("₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹", "01234567890123456789")
    out = fixed.translate(sub_map)
    out = re.sub(r"\d+(?:,\d+)?", lambda mo: " " + num_str_to_tr(mo.group(0)) + " ", out)
    out = re.sub(r"[^a-zA-ZçğıöşüÇĞİÖŞÜâîûÂÎÛ'\s]", " ", out)
    return " ".join(out.split())


STANDALONE_SYMBOL_MAP = {
    "—": ",",
    "–": ",",
    "-": ",",
    "·": ",",
    "•": ",",
    "→": "ardından",
    "=": "eşittir",
    "+": "artı",
    "−": "eksi",
    "×": "çarpı",
    "/": "bölü",
    "%": "yüzde",
    "≥": "en az",
    "≤": "en fazla",
    ">": "büyüktür",
    "<": "küçüktür",
    "±": "artı eksi",
}


def extract_clean_core(tok: str) -> str:
    clean = tok.strip()
    while clean and clean[0] in "([\"'“”‘’•·":
        clean = clean[1:]
    while clean and (
        clean[-1] in ")]>\"'“”‘’,;!?:"
        or (
            clean.endswith(".")
            and clean not in EXACT_TOKEN_MAP
            and not re.fullmatch(r"\d+\.", clean)
        )
    ):
        clean = clean[:-1]
    return clean


def display_token_to_spoken(raw_token: str, is_block_end: bool = False, prev_tok: str = "", next_tok: str = "") -> str:
    """
    Convert a single whitespace-delimited display token into its spoken Turkish phrase,
    preserving natural prosodic punctuation (commas and periods) ONLY where genuinely present.
    """
    tok = raw_token.strip()
    if not tok:
        return ""

    if tok == "/":
        if (
            next_tok.startswith("(")
            or next_tok.startswith("√")
            or next_tok in {"100", "RWL", "Ortalama)", "O", "Hasta", "30", "10"}
            or prev_tok in {"SD", "Pb", "90"}
        ):
            return "bölü"
        return "veya"

    if tok in STANDALONE_SYMBOL_MAP:
        return STANDALONE_SYMBOL_MAP[tok]

    clean = extract_clean_core(tok)

    # Check if token is an ordinal (e.g. '1.', '2.', '7.', 'V.') or dot-abbreviation ('ör.', 'vb.', 'vs.')
    # so we NEVER treat its dot as a sentence-ending stop!
    is_dot_ordinal_or_abbr = bool(
        re.fullmatch(r"\d+\.", clean)
        or clean in {"V.", "ör.", "vb.", "vs."}
    )

    ending = tok.rstrip(")]\"”’")
    last_char = ending[-1:] or ""
    trail_punc = ""
    if is_block_end:
        trail_punc = last_char if last_char in {"?", "!"} else "."
    elif is_dot_ordinal_or_abbr:
        # Only add comma if the raw token explicitly had a comma/colon/semicolon after the dot
        if tok.endswith((",", ";", ":")):
            trail_punc = ","
        else:
            trail_punc = ""
    elif last_char in {".", "!", "?", ";", ":"}:
        trail_punc = "." if last_char == ";" else "," if last_char == ":" else last_char
    elif last_char == "," or (")" in tok and not tok.startswith("(")):
        trail_punc = ","

    # Prevent 'FTA (Hata Ağacı Analizi)' or 'ETA (Olay Ağacı Analizi)' from repeating twice
    if clean in {"FTA", "ETA"} and next_tok.startswith("("):
        return ""

    spoken = expand_clean_token(clean)
    if not spoken:
        return ""

    spoken = re.sub(r"[^a-zA-ZçğıöşüÇĞİÖŞÜâîûÂÎÛ',\s]", " ", spoken)
    spoken = " ".join(spoken.split())
    if not spoken:
        return ""

    return spoken + trail_punc


# ---------------------------------------------------------------------------
# 3. Topic Parser (Must Match /learn/[topicId]/page.tsx Word Order 100%)
# ---------------------------------------------------------------------------
def parse_all_topics() -> list[dict]:
    # Parse the same TypeScript strings as the reader, including escaped quotes.
    read_topics = """
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const topics = [1, 2, 3].flatMap((part) => {
  const input = fs.readFileSync(`src/data/topics-part${part}.ts`, "utf8");
  const compiled = ts.transpileModule(input, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const exports = {};
  vm.runInNewContext(compiled.outputText, { exports }, { timeout: 1000 });
  return exports[`TOPICS_PART_${part}`];
});
process.stdout.write(JSON.stringify(topics));
"""
    source = subprocess.run(
        ["node", "-e", read_topics], cwd=ROOT, check=True, stdout=subprocess.PIPE, text=True
    )
    return json.loads(source.stdout)


def parse_summary_topics() -> list[dict]:
    """Read the same title, opening and teaching sections as the summary page."""
    source = """
const fs = require("node:fs");
const ts = require("typescript");
const vm = require("node:vm");
function load(file) {
  const input = fs.readFileSync("src/data/" + file + ".ts", "utf8");
  const { outputText } = ts.transpileModule(input, {compilerOptions: {module: ts.ModuleKind.CommonJS}});
  const exports = {};
  vm.runInNewContext(outputText, {exports}, {timeout: 1000});
  return exports;
}
const lessons = load("summaryLessons").SUMMARY_LESSONS;
const units = load("summaryIndex").SUMMARY_INDEX.map(({slug, title}) => {
  const {opening, sections} = lessons[slug];
  return {id: slug, title, opening, sections};
});
process.stdout.write(JSON.stringify(units));
"""
    result = subprocess.run(["node", "-e", source], cwd=ROOT, check=True, capture_output=True, text=True)
    return json.loads(result.stdout)


def narration_blocks(topic: dict) -> list[str]:
    if "sections" in topic:
        return [topic["title"], topic["opening"], *(
            text for section in topic["sections"] for text in (section["title"], *section["paragraphs"])
        )]
    return [
        topic["title"], topic["subtitle"], topic["summary"], *topic["paragraphs"],
        *(text for callout in topic.get("callouts", []) for text in (callout["title"], callout["body"])),
        *topic["keyPoints"],
    ]


def narration_hash(blocks: list[str]) -> str:
    text = json.dumps(blocks, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


# ---------------------------------------------------------------------------
# 4. Character-Normalized Monotonic Word Aligner + Native Neural Stream
# ---------------------------------------------------------------------------
def norm_chars(s: str) -> str:
    return "".join(char for char in unicodedata.normalize("NFKC", s).lower() if char.isalnum())


SECOND_PAREN_ACRONYMS = {"GBF", "SDS", "MSDS", "CS₂", "HWE", "ERI", "JDC", "PTSD", "CLP", "SSİY", "UBGT"}


def prepare_speech(blocks: list[str]) -> list[str]:
    spoken_tokens = []

    for block in blocks:
        words = block.split()
        for idx, w in enumerate(words):
            is_end = idx == len(words) - 1
            prev_w = words[idx - 1] if idx > 0 else ""
            next_w = words[idx + 1] if idx + 1 < len(words) else ""
            sp = display_token_to_spoken(w, is_block_end=is_end, prev_tok=prev_w, next_tok=next_w)

            # Deduplicate redundant parenthetical abbreviation/formula immediately following its full name
            # e.g. "Hidroflorik asit (HF)", "Birleşmiş Milletlerin (BM)", "oksijen (O₂),"
            clean = extract_clean_core(w)
            is_single_paren = w.startswith("(") and ")" in w
            is_multi_paren_acro = (w.startswith("(") or ")" in w) and clean in SECOND_PAREN_ACRONYMS
            if (is_single_paren or is_multi_paren_acro) and clean in EXACT_TOKEN_MAP and sp:
                sp_clean = re.sub(r"[.,]", "", sp).strip().lower()
                prev_non_empty = [x for x in spoken_tokens[-6:] if x]
                prev_window_clean = re.sub(r"[.,]", "", " ".join(prev_non_empty).lower())
                sp_words = [x for x in sp_clean.split() if len(x) >= 3]
                if sp_words and any(len(x) >= 4 for x in sp_words) and all(x[:4] in prev_window_clean for x in sp_words):
                    # Preserve any trailing comma or period from the closing paren
                    if sp.endswith("."):
                        sp = "."
                    elif sp.endswith(","):
                        sp = ","
                    else:
                        sp = ""

            # If this token opens a multi-word parenthetical explanation, add a natural breath pause before it
            if w.startswith("(") and ")" not in w and sp and sp not in {",", "."}:
                for prev_i in range(len(spoken_tokens) - 1, -1, -1):
                    if spoken_tokens[prev_i]:
                        if not spoken_tokens[prev_i].endswith((".", ",", "?", "!")):
                            spoken_tokens[prev_i] += ","
                        break

            if sp in {",", "."}:
                # Attach prosodic punctuation directly to preceding spoken word
                for prev_i in range(len(spoken_tokens) - 1, -1, -1):
                    if spoken_tokens[prev_i]:
                        if sp == ".":
                            spoken_tokens[prev_i] = spoken_tokens[prev_i].rstrip(",") + "."
                        elif not spoken_tokens[prev_i].endswith((".", ",", "?", "!")):
                            spoken_tokens[prev_i] += ","
                        break
                spoken_tokens.append("")
            else:
                spoken_tokens.append(sp)

    return spoken_tokens


def speech_hash(spoken_tokens: list[str]) -> str:
    text = json.dumps([VOICE, RATE, PITCH, spoken_tokens], ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def align_words(spoken_tokens: list[str], events: list[dict]) -> tuple[list[list[int]], float]:
    expected_parts = [norm_chars(word) for word in spoken_tokens]
    expected = "".join(expected_parts)
    observed_parts = []
    char_times = []
    for event in events:
        word = norm_chars(event["text"])
        if not word:
            continue
        observed_parts.append(word)
        offset = event["offset"] / 10000
        step = event["duration"] / (10000 * len(word))
        char_times.extend(
            (round(offset + i * step), round(offset + (i + 1) * step))
            for i in range(len(word))
        )

    observed = "".join(observed_parts)
    if not expected or not observed:
        raise ValueError("No speech text or word-boundary events")

    # Index the actual events after each difference instead of carrying drift forward.
    source_position = [None] * len(expected)
    equal_chars = 0
    matcher = SequenceMatcher(None, expected, observed, autojunk=False)
    for operation, start, stop, heard_start, heard_stop in matcher.get_opcodes():
        if operation == "equal":
            equal_chars += stop - start
            source_position[start:stop] = range(heard_start, heard_stop)
        elif operation == "replace":
            for i in range(start, stop):
                source_position[i] = heard_start + (i - start) * (heard_stop - heard_start) // (stop - start)

    timings = []
    cursor = 0
    last_end = 0
    for word in expected_parts:
        positions = [i for i in source_position[cursor:cursor + len(word)] if i is not None]
        cursor += len(word)
        if positions:
            start = max(last_end, char_times[positions[0]][0])
            last_end = max(start, char_times[positions[-1]][1])
            timings.append([start, last_end])
        else:
            timings.append([last_end, last_end])
    return timings, 2 * equal_chars / (len(expected) + len(observed))


def verify_asset(topic: dict, directory: Path) -> None:
    tid = topic["id"]
    blocks = narration_blocks(topic)
    words = sum(len(block.split()) for block in blocks)
    audio = directory / f"{tid}.mp3"
    metadata = json.loads((directory / f"{tid}.json").read_text(encoding="utf-8"))
    timings = metadata["timings"]
    if (
        metadata["topicId"] != tid or metadata["wordCount"] != words or len(timings) != words
        or metadata["textSha256"] != narration_hash(blocks)
        or metadata["speechSha256"] != speech_hash(prepare_speech(blocks))
        or audio.stat().st_size < 10000 or metadata["durationMs"] <= 0
        or metadata["audioSha256"] != hashlib.sha256(audio.read_bytes()).hexdigest()
    ):
        raise ValueError(f"{tid}: audio and lesson text do not match")
    end = 0
    for start, stop in timings:
        if not end <= start <= stop <= metadata["durationMs"]:
            raise ValueError(f"{tid}: invalid word timing {start}, {stop}")
        end = stop


async def synthesize_topic(topic: dict, sem: asyncio.Semaphore, directory: Path) -> None:
    import edge_tts

    tid = topic["id"]
    blocks = narration_blocks(topic)
    spoken_tokens = prepare_speech(blocks)
    mp3_path = directory / f"{tid}.mp3"
    json_path = directory / f"{tid}.json"
    full_spoken_text = " ".join(sp for sp in spoken_tokens if sp)

    async with sem:
        events = []
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(
                    full_spoken_text,
                    VOICE,
                    rate=RATE,
                    pitch=PITCH,
                    boundary="WordBoundary",
                )
                events = []
                with open(mp3_path, "wb") as f:
                    async for chunk in comm.stream():
                        if chunk["type"] == "audio":
                            f.write(chunk["data"])
                        elif chunk["type"] == "WordBoundary":
                            events.append(chunk)
                if events and mp3_path.stat().st_size > 1000:
                    break
                raise ValueError(f"{tid}: no usable audio and word boundaries received")
            except Exception:
                if attempt == 3:
                    raise
                await asyncio.sleep(1.5 * (attempt + 1))

        timings, similarity = align_words(spoken_tokens, events)
        if similarity < 0.98:
            raise ValueError(f"{tid}: word-boundary transcript matched {similarity:.1%}")
        payload = {
            "topicId": tid,
            "wordCount": len(spoken_tokens),
            "durationMs": timings[-1][1],
            "textSha256": narration_hash(blocks),
            "speechSha256": speech_hash(spoken_tokens),
            "audioSha256": hashlib.sha256(mp3_path.read_bytes()).hexdigest(),
            "timings": timings,
        }
        json_path.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
        verify_asset(topic, directory)
        print(
            f"{tid}: {len(timings)} display words | transcript {similarity:.2%}"
            f" | {payload['durationMs'] / 1000:.1f}s",
            flush=True,
        )


async def main():
    parser = argparse.ArgumentParser(description="Generate or verify synchronized lesson audio.")
    parser.add_argument("topic_ids", nargs="*")
    parser.add_argument("--verify", action="store_true")
    parser.add_argument("--output-dir", type=Path, default=OUT_DIR)
    args = parser.parse_args()
    topics = parse_all_topics()
    if args.topic_ids:
        selected = set(args.topic_ids)
        topics = [topic for topic in topics if topic["id"] in selected]
        missing = selected.difference(topic["id"] for topic in topics)
        if missing:
            parser.error(f"Unknown lesson IDs: {', '.join(sorted(missing))}")

    if args.verify:
        for topic in topics:
            verify_asset(topic, args.output_dir)
        print(f"Verified text and timings for {len(topics)} lessons.")
        return

    args.output_dir.mkdir(parents=True, exist_ok=True)
    print(f"Synthesizing {len(topics)} lessons with {VOICE}.", flush=True)
    sem = asyncio.Semaphore(6)
    with tempfile.TemporaryDirectory(dir=args.output_dir, prefix=".audio-") as temporary:
        staging = Path(temporary)
        async with asyncio.TaskGroup() as tasks:
            for topic in topics:
                tasks.create_task(synthesize_topic(topic, sem, staging))
        for asset in staging.iterdir():
            os.replace(asset, args.output_dir / asset.name)
    print(f"Saved {len(topics)} verified audio and timing pairs.")


if __name__ == "__main__":
    asyncio.run(main())
