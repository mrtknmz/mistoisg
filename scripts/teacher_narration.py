"""Turkish phrases and exact display-token spans for the teacher audio."""

import hashlib
import json
import re
import unicodedata
from dataclasses import dataclass
from difflib import SequenceMatcher
from itertools import pairwise

from generate_lesson_audio import (
    EXACT_TOKEN_MAP,
    ORDINAL_MAP,
    ROMAN_VAL,
    ablative,
    expand_clean_token,
    extract_clean_core,
    int_to_tr,
    narration_blocks,
    prepare_speech,
)

VOICE_ID = "04-erkek-sohbet"
VOICE_SHA256 = "b8cd8777062e469659dbdab34741e90e415cec8673de20df56e77c23882cf966"
NARRATION_REVISION = 1

_PRONUNCIATIONS = {
    "20.00'de": "saat yirmide",
    "06.00'da": "saat altıda",
    "ve/veya": "veya",
    "clp/ghs": "ce le pe ve ge he se",
    "anti-hbs": "hepatit be yüzey antikoru",
    "anti-hbc": "hepatit be çekirdek antikoru",
    "hbsag": "hepatit be yüzey antijeni",
    "hbeag": "hepatit be e antijeni",
    "hbig": "hepatit be immünoglobülini",
    "igm": "me tipi antikor",
    "igg": "ge tipi antikor",
    "hiv": "hiv",
    "hbv": "hepatit be virüsü",
    "hcv": "hepatit ce virüsü",
    "hpv": "ha pe ve",
    "dna": "de ne a",
    "koah": "koah",
    "lc₅₀": "öldürücü konsantrasyon elli",
    "taek'in": "Türkiye Atom Enerjisi Kurumunun",
    "pha": "ön tehlike analizi",
    "jsa": "iş güvenliği analizi",
    "jha": "iş tehlike analizi",
    "hbco": "karboksihemoglobin",
    "cohb": "karboksihemoglobin",
    "frank": "frenk",
    "bird": "börd",
    "james": "ceymz",
    "herbert": "hörbırt",
    "carhart": "karhart",
    "rinne": "rine",
    "weber": "veber",
    "cilt": "cilt",
    "rücu": "rücû",
    "caplan": "kaplan",
    "1111": "bin yüz on bir",
    "ramazzini": "ramatsini",
    "ramazzini'nin": "ramatsininin",
    "benign": "benin",
    "ceiling": "siiling",
    "hepatotoksisite": "hepato-toksisite",
    "m.8/ı": "sekizinci maddenin ı bendi",
    "c→b": "C sınıfından B sınıfına",
    "b→a": "B sınıfından A sınıfına",
    "a–b–c–d–e": "A, B, C, D ve E",
    "odds": "ods",
    "cohen'in": "Koen'in",
    "siegrist": "Ziigrist",
    "siegrist'in": "Ziigrist'in",
    "gaitada": "gaitada",
    "kübital/guyon": "kübital veya giyon",
    "adson/roos": "adson ve rus",
    "neer/hawkins": "niir ve hokins",
    "m³/4": "metreküp, dört",
    "v-çentiği": "ve çentiği",
    "45001:2018": "kırk beş bin birin iki bin on sekiz sürümü",
    "45001:2018'dir": "kırk beş bin birin iki bin on sekiz sürümüdür",
    "1/160": "bir bölü yüz altmış",
    "1/320": "bir bölü üç yüz yirmi",
    "≥1/160": "en az bir bölü yüz altmış",
    "≥140/90": "en az yüz kırka doksan",
    "7/35": "günde yedi, haftada otuz beş",
    "8/40": "günde sekiz, haftada kırk",
    "2/10": "günde iki, haftada on",
    "db(a": "a ağırlıklı desibel",
    "db(c": "ce ağırlıklı desibel",
    "db(a)'dır": "a ağırlıklı desibeldir",
    "≥ortaokul": "en az ortaokul",
    "o₂<%19": "oksijen yüzde on dokuzun altında",
    "1:29:300": "bir, yirmi dokuz ve üç yüz",
    "1:10:30:600": "bir, on, otuz ve altı yüz",
    "çsgb": "Çalışma ve Sosyal Güvenlik Bakanlığı",
    "igra": "interferon gama salınım testi",
    "db(c)'dir": "ce ağırlıklı desibeldir",
    "db(c)'ye": "ce ağırlıklı desibele",
    "db(a)'dır": "a ağırlıklı desibeldir",
    "db(a)'ya": "a ağırlıklı desibele",
    "±1/2/3": "artı eksi bir, artı eksi iki ve artı eksi üç",
    "<0/≤35": "sıfırdan az ve en fazla otuz beş",
    "2,5-hekzandion": "iki ve beş konumlu hekzandiyon",
    "2,5-hekzandiona": "iki ve beş konumlu hekzandiyona",
    "1,3-bütadien": "bir ve üç konumlu bütadiyen",
    "0,70'in": "sıfır virgül yetmişin",
    "mavisi/g6pd": "mavisi ve glukoz altı fosfat dehidrogenaz",
}

# When the preceding text already gives the chemical name, read the printed
# notation so that a student can identify it on screen without hearing a duplicate.
_PARENTHETICAL_NOTATION = {
    "Pb": "pe be", "Hg": "he ge", "Cd": "ce de", "Mn": "me ne",
    "Cr": "ce re", "Ni": "ne i", "Tl": "te le", "HbCO": "he be ce o",
    "C₆H₆": "ce altı he altı", "COCl₂": "ce o ce le iki",
    "O₂": "o iki", "O₃": "o üç", "N₂": "ne iki", "NH₃": "ne he üç",
    "Cl₂": "ce le iki", "CH₄": "ce he dört", "CS₂": "ce se iki",
    "SEA": "se e a", "AChE": "a ce he e", "UV": "u ve", "Hz": "he ze",
}
_STYLE = {
    "opening": "Speak like a native Turkish occupational medicine teacher starting a lesson with one student. Keep the reference voice, a warm conversational onset, and clear standard Turkish. Pause briefly after the title. Let the first example sound like a conversation and gently stress the detail that matters. Read every word.",
    "heading": "Turkish male teacher addressing one attentive student. Warm conversational opening, articulate the topic clearly, breathe at the punctuation and let the last syllable settle.",
    "question": "Turkish male teacher posing a thoughtful classroom question. Focus the question word, leave space for the student to think, no exaggerated pitch.",
    "explanation": "Native Turkish male teacher, clear light baritone. Patient classroom explanation, deliberate measurements, natural phrase endings.",
    "summary-opening": "Native Turkish occupational medicine teacher in the reference voice. Explain the opening example to one student with a calm, conversational rhythm. Gently stress the distinction that the student should remember. Keep all the words and let the clauses flow into one another.",
    "case": "Native Turkish male teacher, clear light baritone. Tell the clinical example as a calm real case, with clear questions and pauses.",
    "recap": "Native Turkish male teacher, clear light baritone. Thoughtful short recap, gently stress the distinctions and values.",
}

_REFERENCE_STYLE = (
    "Native Turkish occupational medicine teacher speaking to one student in the reference voice. "
    "Use a measured, conversational cadence. Say article numbers, units and case endings distinctly. "
    "Keep each legal or medical phrase together, pause at the punctuation, and stress the main distinction. "
    "Read every word."
)

_ILO_PROFUSION = {
    "0/-": "sıfır bölü eksi",
    "0/−": "sıfır bölü eksi",
    "3/+": "üç bölü artı",
    "1/2": "bir bölü iki",
    "2/3": "iki bölü üç",
}

_ILO_RADIOGRAPHY_CODES = {
    "p": "pe",
    "q": "kü",
    "r": "re",
    "s": "se",
    "t": "te",
    "u": "u",
    "es": "e se",
    "tb": "te be",
    "ca": "ce a",
    "ax": "a iks",
    "px": "pe iks",
    "p/q/r": "pe, kü ve re",
    "s/t/u": "se, te ve u",
}

_MEASURE_UNITS = {
    "m": "metre",
    "m'ye": "metreye",
    "m/makine": "metre ve makine",
    "Pa": "paskal",
    "V": "volt",
    "V'tur": "volttur",
}
_NUMERIC_SERIES = re.compile(r"\d+(?:,\d+)?(?:[–-](?:\d+(?:,\d+)?|½)){2,}")
_FORMULA_TOPICS = {"M05-T18", "M11-T41", "M11-T42", "epidemiyoloji-ve-tarama"}
_CELL_ASSIGNMENT = re.compile(r"([a-d])=(\d+)")
_MATH_SYMBOLS = {"/": "bölü", "=": "eşittir", "+": "artı", "−": "eksi", "×": "çarpı"}
_MINE_LIMIT_READINGS = {
    "<": "için",
    ">": "için",
    "%19": "yüzde on dokuzun altı",
    "%2": "yüzde ikinin üstü",
    "%0,5": "yüzde sıfır virgül beşin üstü",
}
_NUMERIC_RANGE = re.compile(
    r"(\d+(?:\.\d{3})*(?:,\d+)?)[–-](\d+(?:\.\d{3})*(?:,\d+)?)(?:'([a-zçğıöşü]+))?"
)

_ARTICLE = re.compile(r"m\.(\d+(?:\.\d+|[–-]\d+)?)(?:/([\w–-]+))?(?:'([a-zçğıöşü]+))?", re.IGNORECASE)
_ANNEX = re.compile(r"ek-([ivx]+|\d+)(?:/(\d+))?(?:'([a-zçğıöşü]+))?", re.IGNORECASE)
_NUMBER_WITH_SUFFIX = re.compile(r"(P?%?)(\d+(?:\.\d{3})*)(?:,(\d+))?'([a-zçğıöşü]+)")
_DISEASE_CODE = re.compile(r"([A-E])-(\d+)(?:/([a-zçğıöşü]))?'([a-zçğıöşü]+)")
_STATUTES = {"6331", "4857", "5510", "6098", "657", "1475", "6356", "7036", "3308"}
_LEGAL_OWNERS = {
    "anayasa": "Anayasanın",
    "anayasası": "Anayasasının",
    "kanun": "Kanunun",
    "yönetmelik": "Yönetmeliğin",
    "yönetmeliği": "Yönetmeliğinin",
    "tebliğ": "Tebliğin",
    "kanunu": "Kanununun",
}
_CASE_FOR_SUFFIX = {
    suffix: case
    for case, suffixes in {
        "locative": "de da te ta",
        "relative": "deki daki teki taki",
        "ablative": "den dan ten tan",
        "dative": "e a ye ya ne na",
        "accusative": "i ı u ü yi yı yu yü ni nı nu nü",
        "genitive": "in ın un ün nin nın nun nün",
    }.items()
    for suffix in suffixes.split()
}
_VOWELS = "aeıioöuü"


def _ordinal(value: int) -> str:
    if value in ORDINAL_MAP:
        return ORDINAL_MAP[value]
    word = int_to_tr(value)
    vowel = next(letter for letter in reversed(word) if letter in _VOWELS)
    harmonic = "ıiuü"["aıeiouöü".index(vowel) // 2]
    if word.endswith("dört"):
        word = word[:-1] + "d"
    return word + ("" if word[-1] in _VOWELS else harmonic) + "nc" + harmonic


def _reference_noun(noun: str, case: str, *, possessive: bool = False) -> str:
    if not case:
        return noun
    last_vowel = next(letter for letter in reversed(noun) if letter in _VOWELS)
    a = "a" if last_vowel in "aıou" else "e"
    i = "ıiuü"["aıeiouöü".index(last_vowel) // 2]
    buffer = "n" if possessive else ""
    d = "t" if noun.endswith(tuple("çfhkpsşt")) else "d"
    y = buffer or ("y" if noun[-1] in _VOWELS else "")
    n = "n" if noun[-1] in _VOWELS else ""
    return noun + {
        "locative": buffer + d + a,
        "relative": buffer + d + a + "ki",
        "ablative": buffer + d + a + "n",
        "dative": y + a,
        "accusative": y + i,
        "genitive": n + i + "n",
    }[case]


def _suffixed_number(raw: str) -> str | None:
    match = _NUMBER_WITH_SUFFIX.fullmatch(raw)
    if not match:
        return None
    prefix, integer, decimal, suffix = match.groups()
    reading = int_to_tr(int(integer.replace(".", "")))
    if decimal:
        # Read each decimal place so the printed suffix still agrees with it.
        reading += " virgül " + " ".join(int_to_tr(int(digit)) for digit in decimal)
    elif reading.endswith("dört") and suffix[0] in _VOWELS:
        reading = reading[:-1] + "d"
    return {"P": "pe ", "%": "yüzde ", "": ""}.get(prefix, "") + reading + suffix


def _disease_code(raw: str) -> str | None:
    match = _DISEASE_CODE.fullmatch(raw)
    if not match:
        return None
    group, index, letter, suffix = match.groups()
    code = f"{_LETTER_NAMES[group]} {int_to_tr(int(index))}"
    case = _CASE_FOR_SUFFIX.get(suffix, "")
    if letter:
        return f"{code} kodunun {_LETTER_NAMES[letter.upper()]} " + _reference_noun("bendi", case, possessive=True)
    return f"{code} " + _reference_noun("kodu", case, possessive=True)


def _legal_pronunciation(raw: str, *, has_owner: bool = False) -> str | None:
    annex = _ANNEX.fullmatch(raw)
    if annex:
        number, subsection, suffix = annex.groups()
        value = int(number) if number.isdigit() else ROMAN_VAL.get(number.upper())
        if value is None:
            return None
        case = _CASE_FOR_SUFFIX.get(suffix, "")
        if subsection:
            heading = _reference_noun("başlığı", case, possessive=True)
            return f"{_ordinal(value)} ekin {_ordinal(int(subsection))} konu {heading}"
        noun = "eki" if has_owner else "ek"
        return f"{_ordinal(value)} " + _reference_noun(noun, case, possessive=has_owner)

    match = _ARTICLE.fullmatch(raw)
    if not match:
        return None
    article, division, suffix = match.groups()
    case = _CASE_FOR_SUFFIX.get(suffix, "")
    noun = "maddesi" if has_owner else "madde"
    if "." in article:
        major, minor = map(int, article.split("."))
        return f"{int_to_tr(major)} nokta {int_to_tr(minor)} numaralı " + _reference_noun(noun, case, possessive=has_owner)
    if re.search(r"[–-]", article):
        first, last = map(int, re.split(r"[–-]", article))
        return f"{_ordinal(first)} maddeden {_ordinal(last)} maddeye kadar"
    ordinal = _ordinal(int(article))
    if not division:
        return f"{ordinal} " + _reference_noun(noun, case, possessive=has_owner)
    if division.isupper() and division in _LETTER_NAMES and division not in ROMAN_VAL:
        code = _LETTER_NAMES[division]
        return f"{int_to_tr(int(article))} {code} " + _reference_noun("maddesi", case, possessive=True)

    owner = "maddesinin" if has_owner else "maddenin"
    prefix = f"{ordinal} {owner} "
    if span := re.fullmatch(r"(\d+|[IV]+)[–-](\d+|[IV]+)", division):
        first, last = span.groups()
        if first.isdigit() and last.isdigit():
            noun = _reference_noun("fıkraları", case, possessive=True)
            return f"{prefix}{_ordinal(int(first))} ve {_ordinal(int(last))} {noun}"
        if first in ROMAN_VAL and last in ROMAN_VAL:
            noun = _reference_noun("bentleri", case, possessive=True)
            return f"{prefix}{_ordinal(ROMAN_VAL[first])} ve {_ordinal(ROMAN_VAL[last])} {noun}"
    parent, *children = division.split("-")
    if parent.isdigit():
        phrase, noun = _ordinal(int(parent)), "fıkrası"
    elif parent in ROMAN_VAL:
        phrase, noun = _ordinal(ROMAN_VAL[parent]), "bendi"
    elif parent == "son":
        phrase, noun = "son", "fıkrası"
    else:
        phrase, noun = _LETTER_NAMES.get(parent.upper(), parent), "bendi"
    for child in children:
        prefix += f"{phrase} " + _reference_noun(noun, "genitive", possessive=True) + " "
        phrase = _ordinal(int(child)) if child.isdigit() else _LETTER_NAMES.get(child.upper(), child)
        noun = "bendi" if noun == "fıkrası" else "alt bendi"
    return f"{prefix}{phrase} " + _reference_noun(noun, case, possessive=True)


def _turkish_fold(text: str) -> str:
    return (
        unicodedata.normalize("NFC", text).translate(str.maketrans("Iİ", "ıi")).lower()
    )


def _reference_in_context(raw: str, previous: str, spoken_previous: str) -> tuple[str | None, str]:
    if not raw.lower().startswith(("m.", "ek-")):
        return None, spoken_previous
    owner = _LEGAL_OWNERS.get(previous.lower())
    if previous in _STATUTES and raw.lower().startswith("m."):
        owner = f"{int_to_tr(int(previous))} sayılı Kanunun"
    if raw.lower().startswith("m.") and _ANNEX.fullmatch(previous):
        owner = _reference_noun(spoken_previous.rstrip(".,"), "genitive")
    has_owner = owner is not None or previous.lower().endswith(("'nin", "'nın", "'nun", "'nün")) or previous.lower() in {
        "kanunun", "kanununun", "yönetmeliğin", "yönetmeliğinin", "tebliğin", "anayasanın", "anayasasının",
    }
    reading = _legal_pronunciation(raw, has_owner=has_owner)
    return reading, owner if reading and owner else spoken_previous


def _formula_reading(topic_id: str, raw: str, key: str, following: str) -> str | None:
    if raw == "/" and topic_id in _FORMULA_TOPICS:
        return "bölü, parantez içinde" if following.startswith(("(", "[")) else "bölü"
    if topic_id == "M11-T41":
        if assignment := _CELL_ASSIGNMENT.fullmatch(key):
            letter, value = assignment.groups()
            return f"{_LETTER_NAMES[letter.upper()]} eşittir {int_to_tr(int(value))}"
        if key in {"a", "b", "c", "d"}:
            return _LETTER_NAMES[key.upper()]
        return {
            "[a/(a+b)]": "a'nın a artı be toplamına bölümü",
            "[c/(c+d)]": "ce'nin ce artı de toplamına bölümü",
        }.get(raw)
    if topic_id == "M11-T42":
        return {"sens": "duyarlılık", "spes": "özgüllük"}.get(key)
    if topic_id == "epidemiyoloji-ve-tarama" and raw == "(RR" and following == "−":
        return "parantez içinde rölatif risk"
    return None


def spoken_lesson(topic: dict) -> tuple[list[str], list[int]]:
    blocks = narration_blocks(topic)
    tokens = prepare_speech(blocks)
    boundaries = [0]
    for block in blocks:
        display = block.split()
        offset = boundaries[-1]
        boundaries.append(offset + len(display))
        original = [extract_clean_core(word).replace("’", "'") for word in display]
        names = [word.replace("İ", "i").lower() for word in original]
        mine_limits = topic["id"] == "M12-T47B" and block.startswith("Maden Ek-3 (m.8.5) yasak sınırları:")
        for i, key in enumerate(names):
            index = offset + i
            old = tokens[index]
            before = names[i - 1] if i > 0 else ""
            after = names[i + 1] if i + 1 < len(names) else ""
            further = names[i + 2] if i + 2 < len(names) else ""
            if not old and (key, after) in {
                ("fta", "tümdengelim"),
                ("eta", "tümevarım"),
            }:
                tokens[index] = expand_clean_token(key.upper()) + ","
            if not old:
                continue
            legal_reading, owner_reading = _reference_in_context(
                original[i], original[i - 1] if i else "", tokens[index - 1] if i else ""
            )
            replacement = (
                legal_reading or _PRONUNCIATIONS.get(key)
                or _suffixed_number(original[i]) or _disease_code(original[i])
            )
            formula = _formula_reading(topic["id"], display[i], key, display[i + 1] if i + 1 < len(display) else "")
            if formula:
                replacement = formula
                if display[i] == "/":
                    old = old.rstrip(",")
            if topic["id"] == "M11-T42":
                if display[i] == "[1" and before == "=":
                    replacement = "parantez içinde bir"
                elif display[i].endswith("]") and after == "/":
                    old = old.rstrip(",.") + ","
            if mine_limits:
                reference = display[i] if display[i] in {"<", ">"} else key
                replacement = _MINE_LIMIT_READINGS.get(reference, replacement)
                if key == "m.8.5" and legal_reading:
                    replacement = legal_reading + "ndeki"
                elif key == "50" and after == "ppm":
                    replacement = "milyonda elli"
                elif key == "ppm" and before == "50":
                    replacement = "kısmın üstü"
            if i and legal_reading:
                tokens[index - 1] = owner_reading
            if original[i] == "ALT":
                replacement = "alanin aminotransferaz"
            elif original[i] == "AST":
                replacement = "aspartat aminotransferaz"
            elif key == "ek-1/4" and after == "eğitimi":
                replacement = "birinci ekin dördüncü konu başlığına ilişkin"
            elif legal_reading and key == "m.25/2–3" and before == "hâllerde":
                tokens[index - 1] = tokens[index - 1].rstrip(".,") + ","
                replacement = legal_reading + " uyarınca,"
            elif key == "2,5-hekzandion" and after == "nöropatisi":
                replacement = "iki ve beş konumlu hekzandiyona bağlı"
            elif key == "nöropatisi" and before == "2,5-hekzandion":
                replacement = "nöropati"
            if key == "anti-hbc" and (
                after in {"igg", "igm"}
                or (after == "immünoglobulin" and further in {"g", "m"})
            ):
                replacement = "hepatit be çekirdek antikorunun"
            elif key in {"igm", "igg"} and "anti-hbc" in (before, after):
                replacement = "me tipi" if key == "igm" else "ge tipi"
            elif key == "total" and after == "anti-hbc":
                replacement = "toplam"
            elif key == "anti-hbs" and "hbsag" in names[max(0, i - 8) : i]:
                replacement = "yüzey antikoru"
            elif key in {"g", "m"} and before == "immünoglobulin":
                replacement = "me tipi" if key == "m" else "ge tipi"
            elif topic["id"] == "M04-T15" and key == "ek-2'de":
                replacement = "iki numaralı ekte"
            elif key == "ek-2" and after == "c.1":
                replacement = "ikinci ekin"
            elif key == "c.1" and before == "ek-2":
                replacement = "ce bir kodunda"
            elif topic["id"] == "M12-T47B" and key == "m1":
                replacement = "me bir"
            elif topic["id"] == "M12-T47B" and key == "ek-3" and after == "10.11":
                replacement = "üçüncü ekin"
                old = old.rstrip(",")
            elif topic["id"] == "M12-T47B" and key in {"10.11", "10.15"}:
                replacement = "on nokta on bir" if key == "10.11" else "on nokta on beş numaralı maddeleri"
            elif key == "2.6" and before == "bölüm":
                replacement = "iki nokta altı"
            elif key == "3/2" and after == "fıkra":
                replacement = "üçüncü maddenin ikinci"
                old = old.rstrip(".")
            elif key == "2/2" and before == "madde":
                replacement = "iki, ikinci fıkra"
            elif key == "4/b" and after == "bağ-kur":
                replacement = "dört be kapsamındaki"
            elif topic["id"] == "toz-ve-kanser" and key in {"p", "q", "r", "s", "t", "u"}:
                replacement = _ILO_RADIOGRAPHY_CODES[key]
            elif key == "ala-d" and "dehidrataz" in names[max(0, i - 2):i]:
                replacement = "a le a de"
            elif key == "aside" and after.startswith("dönüş"):
                replacement = "aside"
            elif key == "isıya" and after == "duyarlı":
                replacement = "ısıya"
            elif key == "ek-2" and after in {"5", "beş"}:
                replacement = "Ek ikide"
            elif key == "2'de" and before == "en":
                replacement = "iki numaralı standartta"
            elif key == "beat" and after in {"knee", "elbow"}:
                replacement = "biit"
            elif key in {"knee", "elbow"} and before == "beat":
                replacement = "nii" if key == "knee" else "elbo"
            elif key == "ratio" and before == "odds":
                replacement = "reyşiyo"
            elif key == "acil" and after == "çıkış" and topic["id"] == "M12-T46":
                replacement = "acil"
            elif key in {"ki-kare", "ki–kare"} and after != "testi":
                replacement = "ki kare testi"
            elif key in {"t", "u"} and topic["id"] == "M11-T42B" and after != "testi":
                replacement = "te testi" if key == "t" else "u testi"
            elif key == "c" and before == "ceiling":
                replacement = "ce harfi"
            elif key == "maden" and after == "ek-3" and further.startswith("m.8.5"):
                replacement = "Maden yönetmeliğinin"
            elif key == "ek-3" and before == "maden" and after.startswith("m.8.5"):
                replacement = "üçüncü eki"
            elif key == "onaylı" and after.startswith("defter"):
                replacement = "onaylı"
            elif key == "kurşun" and after == "pb" and further == "zehirlenmesi":
                replacement = "kurşuna bağlı"
            elif (
                key == "zehirlenmesi"
                and i >= 2
                and names[i - 2 : i] == ["kurşun", "pb"]
            ):
                replacement = "zehirlenme"
            elif topic["id"] == "M05-T18" and key in _ILO_PROFUSION:
                replacement = _ILO_PROFUSION[key]
            elif (
                topic["id"] in {"M05-T18", "M05-T19", "M05-T20"}
                and key in _ILO_RADIOGRAPHY_CODES
            ):
                replacement = _ILO_RADIOGRAPHY_CODES[key]
                if topic["id"] == "M05-T18" and (
                    len(key) == 2 or re.match(r"[<\d]", after)
                ):
                    replacement += " kodu"
            elif topic["id"] == "M05-T18" and key == "<1,5" and after == "mm":
                replacement = "bir buçuk"
            elif topic["id"] == "M05-T18" and key == "mm" and before == "<1,5":
                replacement = "milimetrenin altında"
            elif topic["id"] == "M05-T18":
                if key == "≤sağ":
                    replacement = "toplam alanı en fazla sağ"
                elif key == ">sağ":
                    replacement = "toplam alanı sağ"
                elif key == "alanı" and i >= 3 and names[i - 3] == "≤sağ":
                    replacement = "alanı kadar"
                elif key == "alanı" and i >= 3 and names[i - 3] == ">sağ":
                    replacement = "alanından büyük"
                elif key == ">5" and after == "cm" and further == "ve":
                    replacement = "çapı beş"
                elif key == "cm" and before == ">5" and after == "ve":
                    replacement = "santimetreden büyük"
            if "." in key and (number_range := _NUMERIC_RANGE.fullmatch(key)):
                first, last, ending = number_range.groups()
                replacement = f"{expand_clean_token(first)} ila {expand_clean_token(last)}{ending or ''}"
            if key == "m.8.5" and after == "üst":
                replacement = (legal_reading or "sekiz nokta beş numaralı madde") + (
                    "ne göre" if legal_reading and legal_reading.endswith("maddesi") else "ye göre"
                )
            elif original[i] == "Isı" and i > 0:
                replacement = "ısı"
            elif original[i] in _MEASURE_UNITS and re.search(r"\d", before):
                replacement = _MEASURE_UNITS[original[i]]
            elif _NUMERIC_SERIES.fullmatch(key):
                values = [expand_clean_token(value) for value in re.split(r"[–-]", key)]
                replacement = ", ".join(values[:-1]) + " ve " + values[-1]
            if replacement:
                tokens[index] = replacement + (old[-1] if old[-1] in ".,?!" else "")
            if key == "iki" and before == "yüksek" and after == "fev₁":
                tokens[index] = "iki ayrı"
            if re.fullmatch(r"m\.\d+/\d+", key) and _NUMERIC_RANGE.fullmatch(after):
                tokens[index] = tokens[index].rstrip(",.") + ","
            if display[i].endswith(";") and i + 1 < len(display):
                tokens[index] = tokens[index].rstrip(".,") + ","
            tokens[index] = tokens[index].replace("immünoglobulin", "immünoglobülin")
            tokens[index] = tokens[index].replace("hekzandion", "hekzandiyon")

        for i, raw in enumerate(display):
            index = offset + i
            key = original[i]
            if key in {"FTA", "ETA"} and i + 1 < len(display) and display[i + 1].startswith("("):
                tokens[index] = "fe te a," if key == "FTA" else "e te a,"
            if key == "SDS" and i and display[i - 1] == "/":
                tokens[index] = "se de se" + ("," if raw.endswith(",") else "")
            if key and (raw.startswith(("(", "[")) or not tokens[index]):
                reading = _PARENTHETICAL_NOTATION.get(key)
                if topic["id"] == "M06-T24" and block == topic.get("subtitle"):
                    reading = {"Hg": "cıva", "Cd": "kadmiyum", "Mn": "manganez"}.get(key, reading)
                if not tokens[index] and not reading and any(char.isalnum() for char in key):
                    if key == "κ":
                        reading = "kappa"
                    elif key.isupper() and all(letter in _LETTER_NAMES for letter in key):
                        reading = " ".join(_LETTER_NAMES[letter] for letter in key)
                    else:
                        reading = expand_clean_token(key)
                if reading:
                    end = "." if i + 1 == len(display) or raw.endswith(".") else "," if raw.endswith((",", ";", ":")) else ""
                    tokens[index] = reading + end
            if raw == "/" and i and names[i - 1] == "ve" and names[i + 1:i + 2] == ["veya"]:
                tokens[index] = ""
    return tokens, boundaries


@dataclass(frozen=True)
class Passage:
    topic_id: str
    index: int
    start: int
    stop: int
    text: str
    style: str
    pause_ms: int

    @property
    def id(self) -> str:
        return f"{self.topic_id}-{self.index:03d}"

    @property
    def fingerprint(self) -> str:
        return hashlib.sha256(
            f"{VOICE_SHA256}\0{NARRATION_REVISION}\0{self.style}\0{self.text}".encode()
        ).hexdigest()


def speech_fingerprint(parts: list[Passage]) -> str:
    payload = json.dumps(
        [(part.fingerprint, part.start, part.stop, part.pause_ms) for part in parts],
        separators=(",", ":"),
    )
    return hashlib.sha256(payload.encode()).hexdigest()


def _readable_text(tokens: list[str]) -> str:
    text = " ".join(token for token in tokens if token)
    # This spelling keeps the model from running the words together.
    text = re.sub(r"\bon (?=iş gün)", "10 ", text, flags=re.IGNORECASE)
    text = re.sub(r"\botuz (?=iş gün)", "30 ", text, flags=re.IGNORECASE)
    text = re.sub(r"\byirmi beş (?=ila yirmi dokuz virgül dokuz)", "25 ", text)
    text = re.sub(
        r"\byüzde doksan beş (?=güven aralığı)", "yüzde 95 ", text, flags=re.IGNORECASE
    )
    text = re.sub(r"\byüzde doksan dört\b", "yüzde 94", text, flags=re.IGNORECASE)
    text = re.sub(r"\byirmi beş a maddesi\b", "25 A maddesi", text)
    text = re.sub(r"\bde üç kodunda\b", "D üç kodunda", text)
    text = re.sub(r"\bde dört kodunda\b", "D dört kodunda", text)
    text = re.sub(r"\b(formik|oksalik) aside\b", r"\1 asi-de", text)
    text = text.replace("günlük seksen yedi a ağırlıklı desibel", "günlük 87 A ağırlıklı desibel")
    text = text.replace("gama salınım testi", "gama salı-nım testi")
    text = text.replace("yüz kırk ce ağırlıklı desibeldir", "140 C ağırlıklı desibeldir")
    text = text.replace("derinliği ne olursa olsun temel", "derinliği ne olursa olsun, temel")
    text = re.sub(r"\b([İi])ksa\b", r"\1k-sa", text)
    text = re.sub(r"\b([Dd])ehidrogenaz", r"\1e-hidrogenaz", text)
    text = text.replace("glukoz altı fosfat de-hidrogenaz", "glukoz altı fosfat dehidro-genaz")
    text = re.sub(r"\bha pe ve de ne a\b", "HPV DNA", text, flags=re.IGNORECASE)
    text = re.sub(r"(\bhepatit )be\b", r"\1B", text, flags=re.IGNORECASE)
    text = re.sub(r"(\bhepatit )ce\b", r"\1C", text, flags=re.IGNORECASE)
    text = re.sub(r"\b([Pp])nömokonyoz", r"\1nömo-konyoz", text)
    text = re.sub(r"\b([Mm])ezotelyoma", r"\1ezotel-yoma", text)
    text = re.sub(r"\b([Pp])nömotoraks", r"\1nömo-toraks", text)
    text = re.sub(r"\b([Tt])alkozis\b", r"\1alko-zis", text)
    text = re.sub(r"\b([Kk])aolinozis\b", r"\1aoli-nozis", text)
    for name, letters in (
        ("e se", "E S"),
        ("te be", "T B"),
        ("ce a", "C A"),
        ("a iks", "A X"),
        ("pe iks", "P X"),
    ):
        text = re.sub(rf"\b{name}(?= kodu\b)", letters, text, flags=re.IGNORECASE)
    text = re.sub(
        r"(^|[.!?]\s+)([a-zçğıöşüâîû])",
        lambda match: match[1] + ("İ" if match[2] == "i" else match[2].upper()),
        text,
    )
    if text == "Isı yükü, basınç ve aydınlatma.":
        return "ısı yükü, basınç ve aydınlatma."
    if text == "Sonucu işe yarar hâle getirmek.":
        return "Sonu-cu işe yarar hâle getirmek."
    text = text.replace("Ce le pe ve ge he se Etiketleme", "CLP ve GHS etiketleme")
    text = text.replace("Klor ce le iki ise", "Klor, ce le iki, ise")
    return text



def _passage_style(topic, role, index, start, stop, reference_tokens, text):
    if index == 0:
        return _STYLE["opening"]
    if any(i in reference_tokens for i in range(start, stop)):
        return _REFERENCE_STYLE
    if "sections" in topic and index == 1:
        return _STYLE["summary-opening"]
    if role == "explanation" and "Solunum normal değilse" in text:
        return (
            "Native Turkish occupational medicine teacher in the reference voice. Teach this first aid condition calmly. "
            "Articulate the negative word and give it a light emphasis. Keep every word."
        )
    return _STYLE[role]


def passages_for_lesson(
    topic: dict, tokens: list[str], boundaries: list[int]
) -> list[Passage]:
    if "sections" in topic:
        roles = ["heading", "explanation"]
        for section in topic["sections"]:
            roles.extend(["question" if section["title"].endswith("?") else "heading", *(["explanation"] * len(section["paragraphs"]))])
    else:
        roles = (["heading"] * 3 + ["explanation"] * len(topic["paragraphs"])
                 + ["case"] * (2 * len(topic.get("callouts", []))) + ["recap"] * len(topic["keyPoints"]))
    spans = []
    for block, (start, stop) in enumerate(pairwise(boundaries)):
        role = roles[block]
        cursor = start
        words = 0
        last_clause = start
        for i in range(start, stop):
            word = tokens[i]
            words += len(word.split())
            if word.endswith((",", ".", "?", "!")):
                last_clause = i + 1
            ends_coding_example = topic["id"] == "M05-T18" and word == "gösterir."
            if word.endswith((".", "?", "!")) and (words >= 22 or ends_coding_example):
                if i + 1 < stop:
                    spans.append((cursor, i + 1, role, 700 if word.endswith("?") else 285))
                    cursor, words = i + 1, 0
            elif words >= 52 and cursor < last_clause < i + 1:
                spans.append((cursor, last_clause, role, 155))
                cursor = last_clause
                words = sum(len(token.split()) for token in tokens[cursor : i + 1])
        if cursor < stop:
            next_role = roles[block + 1] if block + 1 < len(roles) else None
            if tokens[stop - 1].endswith("?"):
                pause = 775
            elif next_role in {"case", "recap", "question", "heading"} and next_role != role:
                pause = 665
            elif role in {"heading", "question"}:
                pause = 520
            elif role == "recap":
                pause = 390
            else:
                pause = 410
            spans.append((cursor, stop, role, pause))

    # Short successive lines share the same teaching cadence, including title and subtitle.
    merged = []
    for start, stop, role, pause in spans:
        if merged and merged[-1][2] == role:
            prev_start, _, _, _ = merged[-1]
            if sum(len(token.split()) for token in tokens[prev_start:stop]) <= 37:
                merged[-1] = (prev_start, stop, role, pause)
                continue
        merged.append((start, stop, role, pause))
    display = [word for block in narration_blocks(topic) for word in block.split()]
    reference_tokens = {
        index for index, word in enumerate(display)
        if _legal_pronunciation(extract_clean_core(word).replace("’", "'")) is not None
    }
    result = []
    for index, (start, stop, role, pause) in enumerate(merged):
        text = _readable_text(tokens[start:stop])
        style = _passage_style(topic, role, index, start, stop, reference_tokens, text)
        result.append(Passage(topic["id"], index, start, stop, text, style, pause))
    if not result or any(not part.text for part in result):
        raise ValueError(f"{topic['id']}: empty spoken passage")
    return result


_ASR_SPELLINGS = {
    "c.1": "ce bir",
    "c1": "ce bir",
    "m.ö": "milattan önce",
    "m.ö.": "milattan önce",
    "odds": "ods",
    "cohen'in": "koenin",
    "koen'in": "koenin",
    "siegrist": "ziigrist",
    "siegrist'in": "ziigristin",
    "ziigrist'in": "ziigristin",
    "ratio": "reyşiyo",
    "lead": "liid",
    "length": "lengt",
    "time": "taym",
    "bias": "bayas",
    "desibıl": "desibel",
    "decibel": "desibel",
    "ß": "beta",
    "lancet": "lanset",
    "ph": "pe haş",
    "dna": "de ne a",
    "hpv": "ha pe ve",
    "ıgm": "me tipi",
    "ıgg": "ge tipi",
    "james": "ceymz",
    "frank": "frenk",
    "bird": "börd",
    "herbert": "hörbırt",
    "reason": "rizın",
    "reason'ın": "rizının",
    "carhart": "karhart",
    "rinne": "rine",
    "weber": "veber",
    "hz": "hertz",
    "hz'de": "hertzde",
    "khz'de": "kilohertzde",
    "hz'e": "hertze",
    "hz'in": "hertzin",
    "hz'dir": "hertzdir",
    "ml": "mililitre",
    "db(a": "a ağırlıklı desibel",
    "dba": "a ağırlıklı desibel",
    "db(c": "ce ağırlıklı desibel",
    "dbc": "ce ağırlıklı desibel",
    "eliden": "elliden",
    "work-related": "vörk rileyted",
    "diseases": "dizizıs",
    "decibelden": "desibelden",
    "caplan": "kaplan",
    "asbestosis": "asbestozis",
    "sideroziz": "siderozis",
    "stanoziz": "stannozis",
    "baritoziz": "baritozis",
    "fibroziz": "fibrozis",
    "silikosis": "silikozis",
    "ceiling": "siiling",
    "sealing": "siiling",
    "staphylococcus": "stafilokokus",
    "clostridium": "klostridyum",
    "stu": "se te u",
    "mezotelioma": "mezotelyoma",
    "linear": "lineer",
    "feruginöz": "ferrujinöz",
    "çisimçik": "cisimcik",
    "polinoropati": "polinöropati",
    "angiosarkomu": "anjiyosarkomu",
    "bruselos": "bruselloz",
    "brussella": "brusella",
    "sakroelit": "sakroileit",
    "wright": "rayt",
    "sars-cov-2": "sars kov iki",
    "relatif": "rölatif",
    "power": "pavır",
    "cm'dir": "santimetredir",
    "mm'dir": "milimetredir",
    "wilson-jungner": "vilsın yungner",
    "cohort": "kohort",
    "relative": "rölatif",
    "finkelstein": "finkelştayn",
    "lazek": "lazeg",
    "wilcoxon": "vilkokson",
    "kruskal-wallis": "kruskal valis",
    "m3": "metreküp",
    "m2": "metrekare",
}

_LETTER_NAMES = dict(
    zip(
        "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ",
        [
            "a",
            "be",
            "ce",
            "çe",
            "de",
            "e",
            "fe",
            "ge",
            "yumuşakge",
            "he",
            "ı",
            "i",
            "je",
            "ke",
            "le",
            "me",
            "ne",
            "o",
            "ö",
            "pe",
            "re",
            "se",
            "şe",
            "te",
            "u",
            "ü",
            "ve",
            "ye",
            "ze",
        ],
    )
)
_LETTER_NAMES.update({"Q": "kü", "X": "iks"})

_NUMBER_FRAGMENT = re.compile(r"^[%+−-]?\d+(?:[.,]\d+)*$")
_ASR_NUMBER = re.compile(
    r"[%+−-]?\d+(?:[.,]\d+)*(?:[–-]\d+(?:[.,]\d+)*)*(?:'[a-zçğıöşü]+)?[,.]?"
)


def _joined_numbers(words: list[dict]) -> list[dict]:
    """Restore numeric spans split around unspaced punctuation or case suffixes."""
    joined = []
    for word in words:
        if joined:
            previous = joined[-1]
            current_text = word["word"]
            prev_text = previous["word"].strip()
            combined = prev_text + current_text
            numeric_span = (
                prev_text == "%" or _ASR_NUMBER.fullmatch(prev_text)
            ) and _ASR_NUMBER.fullmatch(combined)
            joined_text = _turkish_fold(combined.rstrip(".,"))
            compound_name = (
                any(
                    term.startswith(joined_text)
                    for term in ("sars-cov-2", "wilson-jungner")
                )
                and "-" in joined_text
            )
            metric_unit = re.fullmatch(r"(?:m|cm|mm)[23]", combined)
            if current_text == current_text.lstrip() and (
                numeric_span or compound_name or metric_unit
            ):
                previous["word"] += current_text
                previous["end"] = word["end"]
                continue
        joined.append(dict(word))
    legal_nouns = ("madde", "fıkra", "bent")
    for index, (previous, current) in enumerate(pairwise(joined)):
        label = _turkish_fold(extract_clean_core(previous["word"]))
        unit = extract_clean_core(current["word"]).replace("’", "'")
        ordinal = re.fullmatch(r"(\d+)\.", label)
        if ordinal and unit.lower().startswith(legal_nouns):
            # Whisper often writes a spoken ordinal as a number followed by a
            # dot in legal references, including ordinals absent from the map.
            previous["word"] = _ordinal(int(ordinal[1]))
        if unit.lower() == "kodu" and label in {"es", "tb", "ca", "ax", "px"}:
            previous["word"] = _ILO_RADIOGRAPHY_CODES[label]
        if re.fullmatch(
            r"\d+\.\d{1,2}\.", previous["word"].strip()
        ) and unit.lower().startswith("madde"):
            first, last = label.split(".")
            previous["word"] = (
                f"{expand_clean_token(first)} nokta {expand_clean_token(last + '.')}"
            )
        if unit.lower() == "numaralı" and re.fullmatch(r"\d+\.\d{1,2}", label):
            following = extract_clean_core(joined[index + 2]["word"]).lower() if index + 2 < len(joined) else ""
            if following.startswith("madde"):
                major, minor = map(int, label.split("."))
                previous["word"] = f"{int_to_tr(major)} nokta {int_to_tr(minor)}"
        weighted_level = re.fullmatch(r"(\d+)([abc])", label)
        if weighted_level and unit.lower() == "ağırlıklı":
            number, band = weighted_level.groups()
            previous["word"] = f"{int_to_tr(int(number))} {_LETTER_NAMES[band.upper()]}"
        if unit in _MEASURE_UNITS and _NUMBER_FRAGMENT.fullmatch(label):
            current["word"] = _MEASURE_UNITS[unit]
        if label == "osas" and re.match(r"18[.]?001\b", unit):
            previous["word"] = "ohsas"
        if label in {"bölüm", "bent", "madde"} and re.fullmatch(r"\d+\.\d{1,2}", unit):
            first, last = unit.split(".")
            current["word"] = (
                f"{expand_clean_token(first)} nokta {expand_clean_token(last)}"
            )
        if label in {"madde", "fıkra", "bent", "ek"} and re.fullmatch(
            r"\s*\d+\.", current["word"]
        ):
            following = extract_clean_core(joined[index + 2]["word"]).lower() if index + 2 < len(joined) else ""
            if not following.startswith(legal_nouns):
                current["word"] = current["word"][:-1]
    return joined


def _normalized_word(text: str, *, recognized: bool = False) -> str:
    raw = extract_clean_core(text).replace("’", "'")
    if raw in _LETTER_NAMES:
        return _LETTER_NAMES[raw]
    clean = _turkish_fold(raw)
    if recognized and clean:
        numeric_range = _NUMERIC_RANGE.fullmatch(clean)
        numeric_ablative = re.fullmatch(
            r"(\d+(?:\.\d{3})*(?:,\d+)?)'(?:den|dan|ten|tan)", clean
        )
        legal = _legal_pronunciation(raw) or _suffixed_number(raw) or _disease_code(raw)
        cell = _CELL_ASSIGNMENT.fullmatch(clean)
        if cell:
            letter, value = cell.groups()
            clean = f"{_LETTER_NAMES[letter.upper()]} eşittir {int_to_tr(int(value))}"
        elif legal:
            clean = _turkish_fold(legal)
        elif clean in _ASR_SPELLINGS:
            clean = _ASR_SPELLINGS[clean]
        elif raw == "M1":
            clean = "me bir"
        elif raw == "1111":
            clean = _PRONUNCIATIONS["1111"]
        elif numeric_range:
            first, last, ending = numeric_range.groups()
            clean = f"{expand_clean_token(first)} ila {expand_clean_token(last)}{ending or ''}"
        elif numeric_ablative:
            clean = ablative(expand_clean_token(numeric_ablative[1]))
        elif re.fullmatch(r"[%+−-]?\d+\.\d{1,2}(?:'[a-zçğıöşü]+)?", clean):
            clean = expand_clean_token(clean.replace(".", ","))
        elif raw in EXACT_TOKEN_MAP or any(char.isdigit() for char in raw):
            clean = _turkish_fold(expand_clean_token(raw))
        clean = re.sub(r"^ramazzini", "ramatsini", clean)
        clean = re.sub(r"^pneumokon(?:yo|yu)[sz]", "pnömokonyoz", clean)
        clean = re.sub(r"^pneumotoraks", "pnömotoraks", clean)
        clean = re.sub(r"^epidemioloji", "epidemiyoloji", clean)
        clean = re.sub(r"^(?:n|en)[ -]?hek[sz]an", "en hekzan", clean)
        clean = clean.replace("heksandiyon", "hekzandiyon").replace(
            "hekzandion", "hekzandiyon"
        )
    clean = re.sub(r"\bil[aâ]\b", "ile", clean)
    # A circumflex may be omitted in a Turkish transcript even when heard clearly.
    return "".join(char for char in clean if char.isalnum()).translate(
        str.maketrans("âîû", "aiu")
    )


def align_passage(
    tokens: list[str], words: list[dict], duration_ms: int
) -> tuple[list[list[int]], dict]:
    expected_parts = [_normalized_word(token) for token in tokens]
    expected = "".join(expected_parts)
    spoken_forms = {" " + _turkish_fold(token.strip(".,?!")) + " " for token in tokens}
    observed_parts = []
    char_times = []
    for word in _joined_numbers(words):
        raw = extract_clean_core(word["word"]).strip("-")
        value = _normalized_word(word["word"], recognized=True)
        explicit_operator = _MATH_SYMBOLS.get(raw)
        if explicit_operator and any(f" {explicit_operator} " in form for form in spoken_forms):
            value = _normalized_word(explicit_operator)
        if re.fullmatch(r"\d+\.\d{1,2}", raw):
            major, minor = map(int, raw.split("."))
            dotted = f" {int_to_tr(major)} nokta {int_to_tr(minor)} "
            if any(dotted in form for form in spoken_forms):
                value = _normalized_word(dotted)
        notation = re.fullmatch(r"([A-Za-zÇĞİÖŞÜçğıöşü]+)([0-9]*)", raw.replace("-", ""))
        if notation:
            letters, digits = notation.groups()
            code = letters.upper()
            chemical_or_unit = code in {"CO", "CR", "NI", "MN", "CD", "PB", "HG", "HZ"}
            if code in _LETTER_NAMES and digits:
                numbered_letter = f" {_LETTER_NAMES[code]} {int_to_tr(int(digits))} "
                if any(numbered_letter in token for token in spoken_forms):
                    value = _normalized_word(numbered_letter)
            if len(code) > 1 and (letters.isupper() or chemical_or_unit) and all(c in _LETTER_NAMES for c in code):
                spelling = " ".join(_LETTER_NAMES[c] for c in code)
                if any(" " + spelling + " " in token for token in spoken_forms):
                    # A transcriber can write spoken letters as an initialism,
                    # occasionally joining a following number (e.g. Cr6).
                    value = spelling.replace(" ", "") + _normalized_word(digits, recognized=True)
        if not value:
            continue
        observed_parts.append(value)
        start = round(word["start"] * 1000)
        length = max(0, (round(word["end"] * 1000) - start)) / len(value)
        char_times.extend(
            (round(start + j * length), round(start + (j + 1) * length))
            for j in range(len(value))
        )
    observed = "".join(observed_parts)
    if not expected or not observed:
        raise ValueError("Speech or word timestamps are missing.")

    positions = [None] * len(expected)
    matched = [False] * len(expected)
    differences = []
    matcher = SequenceMatcher(None, expected, observed, autojunk=False)
    for op, lo, hi, heard_lo, heard_hi in matcher.get_opcodes():
        if op == "equal":
            positions[lo:hi] = range(heard_lo, heard_hi)
            matched[lo:hi] = [True] * (hi - lo)
            continue
        differences.append((op, expected[lo:hi], observed[heard_lo:heard_hi]))
        if op == "replace":
            positions[lo:hi] = [
                heard_lo + index * (heard_hi - heard_lo) // (hi - lo)
                for index in range(hi - lo)
            ]

    timings = []
    cursor = previous = 0
    missing = []
    per_token_matches = []
    for index, token in enumerate(expected_parts):
        offsets = [
            value
            for value in positions[cursor : cursor + len(token)]
            if value is not None
        ]
        mask = matched[cursor : cursor + len(token)]
        if token and not any(mask):
            missing.append(index)
        per_token_matches.append(round(sum(mask) / len(mask), 3) if mask else 1.0)
        cursor += len(token)
        if offsets:
            start = min(duration_ms, max(previous, char_times[offsets[0]][0]))
            end = min(duration_ms, max(start, char_times[offsets[-1]][1]))
        else:
            start = end = previous
        timings.append([start, end])
        previous = end
    return timings, {
        "characterAgreement": round(matcher.ratio(), 5),
        "missingDisplayTokens": missing,
        "displayTokenAgreement": per_token_matches,
        "differences": differences,
    }


def numeric_review(display: list[str], spoken: list[str], match: dict) -> list[int]:
    return [
        i
        for i, (visible, said, similarity) in enumerate(
            zip(display, spoken, match["displayTokenAgreement"])
        )
        if re.search(r"\d", visible) and said and similarity < 0.92
    ]


def terminology_review(display: list[str], spoken: list[str], match: dict) -> list[int]:
    flagged = []
    for i, (visible, said, similarity) in enumerate(
        zip(display, spoken, match["displayTokenAgreement"])
    ):
        word = _turkish_fold(said.strip(".,?!"))
        original = _turkish_fold(extract_clean_core(visible))
        source_term = len(word) >= 4 and word.isalpha() and original == word
        pronunciation = word in {
            "kurşuna bağlı",
            "onaylanmış",
            "deri",
            "zehirlenme",
            "rücû",
        }
        if (source_term and similarity < 0.55) or (pronunciation and similarity < 0.70):
            flagged.append(i)
    return flagged
