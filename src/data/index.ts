import { LESSON_SYMBOLS } from "./lessonSymbols";
import { LESSON_EXERCISES } from "./lessonExercises";
import { CHAPTERS } from "./chapters";
import { TOPICS_PART_1 } from "./topics-part1";
import { TOPICS_PART_2 } from "./topics-part2";
import { TOPICS_PART_3 } from "./topics-part3";
import { QUESTIONS_PART_1 } from "./questions-part1";
import { QUESTIONS_PART_2 } from "./questions-part2";
import { QUESTIONS_PART_3 } from "./questions-part3";
import { QUESTIONS_PART_4 } from "./questions-part4";
import { QUESTIONS_PART_5 } from "./questions-part5";
import { QUESTIONS_PART_6 } from "./questions-part6";
import { QUESTIONS_PART_7 } from "./questions-part7";
import { COMPARISONS } from "./comparisons";
import { FLASHCARDS } from "./flashcards";
import { MOCK_EXAMS } from "./exams";
import { Chapter, Question, Topic } from "@/types/study";

export const TOPICS: Topic[] = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
];

export const LESSON_SEARCH_TEXT: Record<string, string> = Object.fromEntries(
  TOPICS.map((topic) => {
    const exercise = LESSON_EXERCISES[topic.id];
    const symbols = LESSON_SYMBOLS[topic.id];
    const text = [
      topic.title, topic.subtitle, topic.summary, ...topic.keyPoints, ...topic.paragraphs,
      ...(topic.tables ?? []).flatMap((table) => [table.title, ...table.headers, ...table.rows.flat()]),
      ...(topic.callouts ?? []).flatMap((callout) => [callout.title, callout.body]),
      ...(exercise ? [exercise.title, exercise.question, exercise.answer] : []),
      ...(symbols?.signs.flatMap((sign) => [sign.name, sign.shape]) ?? []),
    ].join(" ");
    return [topic.id, text.toLocaleLowerCase("tr-TR")];
  })
);

export const QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
  ...QUESTIONS_PART_5,
  ...QUESTIONS_PART_6,
  ...QUESTIONS_PART_7,
];

export { CHAPTERS, COMPARISONS, FLASHCARDS, MOCK_EXAMS };

export const CHAPTER_BY_ID: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);

export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);

export function getTopicsByChapter(chapterId: string): Topic[] {
  return TOPICS.filter((t) => t.chapterId === chapterId);
}

export function getQuestionsByChapter(chapterId: string): Question[] {
  return QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionsByTopic(topicId: string): Question[] {
  return QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getNextTopic(currentTopicId: string): Topic | null {
  const idx = TOPICS.findIndex((t) => t.id === currentTopicId);
  if (idx === -1 || idx + 1 >= TOPICS.length) return null;
  return TOPICS[idx + 1];
}

export function getPrevTopic(currentTopicId: string): Topic | null {
  const idx = TOPICS.findIndex((t) => t.id === currentTopicId);
  if (idx <= 0) return null;
  return TOPICS[idx - 1];
}

/**
 * Hızlı Referans Tablosu (Quick Lookup Dialog)
 */
export const QUICK_REFERENCE_TABS = [
  {
    id: "sureler",
    label: "Süreler & Sayılar",
    rows: [
      { k: "İşyeri Hekimi (dk / tam gün / m.6/4)", v: "Az: 5 dk (2000) · Tehlikeli: 10 dk (1000) · Çok T.: 15 dk (750) · Çırak/stajyer süre hesabına dâhil edilmez" },
      { k: "DSP (Sadece Çok Tehlikeli 10+ · 7 unvan)", v: "10-49: 10 dk · 50-249: 15 dk · 250+: 20 dk (Tam gün hekimde yok · 7538 m.18 ile 7 unvan)" },
      { k: "Periyodik Muayene, Rapor & E-Reçete", v: "1-3-5 yıl · Çocuk/genç/gebe: 6 ay · Gece: hekimce düzenli (28717 m.7) · İYH rapor: ≤2 gün · E-reçete: yalnız kendi çalışanına" },
      { k: "Risk Değ. & Acil Durum Planı", v: "Çok T.: 2 yıl · Tehlikeli: 4 yıl · Az T.: 6 yıl (Tatbikat: Yılda 1; maden plan ve tatbikat: 6 ay)" },
      { k: "İSG Temel Eğitim (2 Nisan 2026)", v: "+2 sa İşe Başlama (yüz yüze) · Temel 8/12/16 sa (3 ayda, 60 puan sınav) · Tekrar 3/2/1 yıl (≥8 sa)" },
      { k: "Destek Elemanı / İlkyardımcı & Yangın", v: "Çok tehlikeli / tehlikeli / az tehlikeli işlerde söndürme, kurtarma ve koruma ekiplerinin her biri için 30/40/50 çalışan başına bir destek elemanı. 10’dan az çalışanda üç ekip için bir özel eğitimli kişi yeterli olabilir. İlkyardımcı sayısı ayrıca 10/15/20 kuralıyla hesaplanır." },
      { k: "SGK Bildirim, Gelir & Kısa Vadeli Prim", v: "İşveren: 3 iş günü · Hastane: 10 gün · Tam gelir: %70 (bakıma muhtaç %100) · Kısa vadeli prim (7524): %2,25" },
      { k: "Kayıt Saklama Süresi", v: "Standart: 15 yıl · Asbest, kanserojen ve gizli biyolojik etken: 40 yıl" },
      { k: "İSGB (m.10), OSGB (m.12) ve İhtar", v: "İSGB: 8-8-12 m² · OSGB: 10-10-15-12 m² (muayene, İGU, ilkyardım, bekleme; komşu iller, 5 yıl vize) · 220 sa · İhtar: 100 / 200 / 300" },
      { k: "7,5 Saatten Az İşler (m.5)", v: "Kurşun teksif: 4 sa · Cıva, CS₂, insektisit: 6 sa · Su altı: 7-6-5-4 sa · Dalgıç: 3 sa / ½ sa" },
      { k: "4857 Süreler, Analık (7578) ve 1475/5510", v: "Deneme: 2/4 ay · m.26 fesih: 6 iş günü / 1 yıl · Analık (7578): 8+16=24 hf (çoğul 26), babalık 10 gün · Kıdem: 1475 m.14 · Malullük: %60" },
    ],
  },
  {
    id: "sinirlar",
    label: "Sınır Değerler",
    rows: [
      { k: "Gürültüde eylem ve sınır değerleri", v: "80 dB(A) aşılırsa koruyucu hazır edilir. 85 dB(A) ve üzerinde kullanım sağlanır. 87 dB(A) sınır: koruyucunun azaltımı hesaba katılır. Eşit iki bağımsız kaynak toplamı yaklaşık +3 dB." },
      { k: "Titreşim El-Kol / Tüm Vücut", v: "El-Kol: 2,5 / 5 m/s² · Tüm Vücut: 0,5 / 1,15 m/s²" },
      { k: "Kurşun (Pb) Hava ve Kan", v: "Hava: 0,15 mg/m³ (gözetim: haftalık 40 sa TWA >0,075) · Kan: 70 µg/100 mL (gözetim >40)" },
      { k: "Asbest ve Kanserojen Ek-2 (eski Ek-3)", v: "Asbest: 0,1 lif/cm³ (grafi ≤2 yıl) · Benzen: 1 ppm · VCM: 3 ppm · Sert ağaç tozu: 5,0 mg/m³ (diğer ağaç tozuyla karışırsa tamamı)" },
      { k: "Kimyasal Ek-3 Yasaklı 4 Madde", v: "2-naftilamin, 4-aminodifenil ve benzidin ile bunların tuzları, ayrıca 4-nitrodifenil. Limit %0,1. M.11/1-a belirtilen orandan fazlasını, Ek-3 karışım/atık istisnası için sınırın altını tarif eder." },
      { k: "Alevlenir Sıvılar (SEA/CLP · 32345 RG)", v: "Kat 1: <23 °C & ≤35 °C · Kat 2: <23 °C & >35 °C · Kat 3: ≥23 °C ve ≤60 °C (eski 2013 m.4 mülga)" },
      { k: "Kimyasal Ek-1 (TWA / STEL · 32345 RG)", v: "Cl₂: yalnız STEL 0,5 · H₂S: 5/10 · NH₃: 20/50 · Toluen/Ksilen: 50/100 (Deri) · Hg: 0,02 mg/m³ · CO 20/100 AB 2017/164 (TR Ek-1 satırı yok; Maden 50 ppm)" },
      { k: "Kristal Silika ve Solunabilir Toz", v: "10/(%SiO₂+2) · Kuvars 0,1 / Kristobalit 0,05 mg/m³ · Kömür ≤%5 SiO₂: 2,4 mg/m³ · Solunabilir: 0,1–5,0 µm" },
      { k: "İyonizan Radyasyon (RGY m.10 & 33109 RG)", v: "RGY m.10: Görevli etkin 20 mSv/yıl (tek yıl ≤50), göz 150, cilt 500; 16–18 yaş 6/50/150; toplum 1 mSv. 33109 RG (16 Aralık 2025) ile Radyoloji m.13 ve Nükleer Tıp m.12’deki eski 20/50 mSv fıkraları kalktı; doz sınırları NDK düzenlemelerine bırakıldı." },
      { k: "TS EN 14387 & EN 149 & EN 1089-3", v: "A Kahv · B Gri · E Sarı · K Yeşil · P Beyaz · FFP1/2/3: %80/94/99 · Tüp: O₂ Beyaz, N₂ Siyah, Asetilen Kestane, CO₂ Gri, Zehirli Sarı" },
      { k: "Kapalı Alan O₂ ve AC/DC Elektrik", v: "OSHA’da O₂ <%19,5 veya >%23,5 tehlikeli atmosfer ölçütüdür. Kuvvetli Akım Tesisleri Yönetmeliği m.4’te alçak gerilimde >50 V tehlikeli, fazlar arasında >1.000 V yüksek gerilimdir. 30 mA artık akım düzeni ek koruma sağlar." },
    ],
  },
  {
    id: "toksikoloji",
    label: "Toksikoloji ve Klinik",
    rows: [
      { k: "Kurşun (Pb)", v: "Burton çizgisi, düşük bilek, bazofilik noktalanma, ALA ve ZPP artışı · EDTA / DMSA" },
      { k: "Cıva (Hg) ve Kadmiyum (Cd)", v: "Hg: Eretizm, tremor · Cd: β₂-mikroglobulin, Itai-Itai · Organik Hg ve kronik Cd'de BAL kontrendike" },
      { k: "Manganez (Mn)", v: "Kaynakçı · Globus pallidus birikimi, levodopaya dirençli parkinsonizm" },
      { k: "Arsenik, Krom VI ve HF / Fenol", v: "As: Mees (Arsin: hemoliz) · Cr VI: septum perforasyonu · HF: Kalsiyum glukonat · Fenol: PEG" },
      { k: "Benzen, Toluen ve n-Hekzan", v: "Benzen: S-PMA veya t,t-MA (daha az özgül) · Toluen: o-krezol, hippurik asit (düşük maruziyette sınırlı) · n-Hekzan ve MnBK: 2,5-hekzandion" },
      { k: "MetHb, Metanol, Etilen Glikol ve NG", v: "Methemoglobin ko-oksimetri ile ölçülür. Metilen mavisi G6PD eksikliğinde kontrendikedir. Metanol ve etilen glikol zehirlenmesinde fomepizol değerlendirilebilir. Etilen glikol, oksalat kristalleri ve akut böbrek hasarıyla ilişkilidir." },
      { k: "Diasetil, Sert Metal ve IARC", v: "Diasetil: bronşiyolitis obliterans · Kobalt/WC: dev hücreli pnömoni · Stiren/Anilin: 2A · IARC Grup 4 (2019'da kaldırıldı)" },
      { k: "CO, H₂S, HCN ve Organofosfat", v: "CO: ko-oksimetre · H₂S ve HCN: sitokrom oksidaz · OP: atropin ve PAM (İntermediate 24–96 sa; OPIDN 1–3 hf)" },
      { k: "Odyometri, SFT ve Biyoistatistik", v: "GBİK: sık 3–6 kHz çentiği · Erişkin SFT: en iyi iki FEV₁ ve FVC farkı ≤150 mL, son ekspirasyon 2019 ATS/ERS ölçütleriyle değerlendirilir · Neonatal 0–27 / postneonatal 28–364 gün · Güç = 1 − β" },
    ],
  },
  {
    id: "acil-saha",
    label: "Acil, Atık ve Saha",
    rows: [
      { k: "Tetanoz Profilaksisi", v: "Seri tam: temiz ≥10 yıl / kirli ≥5 yıl sonra rapel. Eksik veya bilinmeyen seri: aşı, kirli yarada ayrıca TIG. Kirli yarada HIV veya ağır immün yetmezlikte TIG." },
      { k: "Gıda Zehirlenmeleri ve Su Hijyeni", v: "S. aureus 30 dk–8 sa, C. perfringens 6–24 sa, nontifoidal Salmonella 6 sa–6 gün. Yemek örneği 72 saat. Şebeke uç noktasında olağan serbest klor 0,2–0,5 mg/L." },
      { k: "Tıbbi Atık Kapları ve Süre (29959 RG)", v: "Kırmızı torba (çift kat 100 µm, taşıma ≥10 kg). Patolojik atık ayrı kırmızı kapta, kesici-delici atık işaretli, delinmeye dayanıklı kutuda. Doluluk en fazla 3/4. Geçici depo 48 saat, +4 °C ve yeterli kapasitede bir hafta." },
      { k: "Maden Gaz Sınırları (Ek-3 m.8.5)", v: "O₂ <%19 · CH₄ >%2 · CO >50 ppm · CO₂ >%0,5: normal çalışma durur. H₂S için 8 saatlik üst sınır 20 ppm. Ayak/yol metanı en çok %1,5, dönüş yolu %1." },
      { k: "Yapı İşleri Bildirim ve Korkuluk", v: ">30 iş günü ve >20 çalışan veya >500 yevmiye · Korkuluk ≥100 cm · Topuk ≥15 cm · Boşluk ≤47 cm" },
      { k: "İş Ekipmanları (33116 RG) & Katsayılar", v: "İskele en çok 6 ay, katodik koruma 1 yıl (33116 RG). Sabit LPG yazılı plan ve 10. yılda yeniden değerlendirme. Basınçlı kapta yıllık test işletme/azami basınçla, 3 yıllık veya önemli onarım sonrası test standartla, değeri yoksa azami basıncın 1,5 katıyla yapılır." },
      { k: "Ek-9 El İşaretleri & Sesli Tahliye", v: "Başlat: 2 kol yatay · Dur: Sağ kol yukarı · Acil Dur: 2 kol yukarı · Tamam: Eller göğüste · Tahliye: Sürekli ses" },
      { k: "İlkyardım ve Revir Acilleri", v: "Dokuzlar: baş-boyun %9, her kol %9, gövdenin önü ve arkası ayrı ayrı %18, her bacak %18, perine %1. Kimyasal göz temasında hemen irrigasyon. Anafilaksi, ERC erişkin: 0,5 mg IM adrenalin, düzelmezse 5 dk sonra tekrar." },
      { k: "İSG Tarihi, ILO 2022 ve m.8/2", v: "Ramazzini (1700) · ILO 155/187 Temel Sözleşme (10/10 onaylı) · Onaysız ILO: 1, 162, 170, 190 · m.8/2: İYH/İGU 3/6 ay, OSGB 6 ay/1 yıl askı (7538 m.20), ≥1 yıl tazminat" },
    ],
  },
  {
    id: "guncel2026",
    label: "2025–2026 Güncel",
    rows: [
      { k: "GAZİÖDM Sınav Tarihi ve Kesim Tarihi", v: "13 Aralık 2026 Pazar 14:15 · Giriş belgesi: 2 Aralık 2026 (ais.gazi.edu.tr) · Mevzuat kesim tarihi: 1 Eylül 2026" },
      { k: "Sitedeki denemelerin puanlaması", v: "50 özgün soru ve 75 dakika. Her doğru 2 puan, yanlış ve boş 0 puan. 35 doğru 70 puandır. 2026-İSG/2 için Gazi’nin açıkladığı yazılı sınav süresi de 75 dakikadır." },
      { k: "1 Mayıs 2026 (7578 Kanun · 33240 RG)", v: "Analık (4857 m.74 & 5510 m.18): 8+16=24 hf (çoğul 26 hf), doğum öncesi son 2 hf · Babalık (Ek m.2): 10 gün · Koruyucu aile (m.74): 10 gün ücretsiz" },
      { k: "Ocak & Nisan 2026 (33144/33211/33212)", v: "Konsey: yılda ≥1 olağan (1/3 olağanüstü) · NACE (33211) · Eğitim (33212): ≥2 sa yüz yüze işe başlama, 60 puan (2 ek hak), tekrar ≥8 sa" },
      { k: "21 Temmuz 2026 (33316 RG Maden)", v: "Grizulu ocaklarda yedek fan devreye girme testi en geç ayda bir. Yeraltı kömürde ana ve yedek fanın otomatik yedek güç bağlantısına ilişkin yeni durdurma bendi 30 Haziran 2027’de yürürlüğe girer. 1 Eylül 2026 kesiminde uygulanmaz." },
      { k: "2023–2026 Diğer Önemli Güncellemeler", v: "7590 s.K. m.15 (1 Ağustos 2026: 5510 m.81/3 devlet katkısı kalktı) · 7566 s.K. (1 Ocak 2026: MYÖ %21, tavan 9 kat) · 33102 RG OED (1 Ocak 2026: OED-Net 30 gün, 500+/200+/100+) · 33109 RG (16 Aralık 2025: NDK doz atfı) · 2025/3 CB (mobbing) · 32832 RG (<50 az tehlikeli sınav kalktı) · 32345 RG (Ek-1 & SEA/CLP) · 7538 (ÇASMER, DSP 7 unvan, OSGB 6 ay/1 yıl askı) · 7553 turizm (4 gün) · 7555 KEP · 33116 EKİPNET · 33120 İlkyardım (son 3 ay)" },
    ],
  },
];

/**
 * Yerel akıllı Hekim Asistanı motoru (/tutor sayfası için)
 * API anahtarı gerektirmeden tüm 60 konu, 450 soru, 225 kart ve 40 karşılaştırmayı sentezler.
 */
export function generateTutorReply(
  userQuery: string,
  selectedTopicId: string,
  turnIndex = 0
): { reply: string; relatedTopicIds: string[]; suggestedPrompts: string[] } {
  const q = userQuery.toLocaleLowerCase("tr-TR").trim();
  const topic = TOPIC_BY_ID[selectedTopicId] ?? TOPICS[0];

  if (q.includes("bu konunun çözümlü alıştırması")) {
    const exercise = LESSON_EXERCISES[topic.id];
    if (exercise) return {
      reply: `**${exercise.title}**\n${exercise.question}\n\n${exercise.answer}`,
      relatedTopicIds: [topic.id],
      suggestedPrompts: ["Bu konudan başka bir örnek soru göster", "Bu konudaki temel süreleri özetle"],
    };
  }

  const stopWords = new Set([
    "nedir", "nasıl", "hangi", "kaç", "olan", "için", "göre", "ile", "veya",
    "konu", "konuda", "konudan", "konudaki", "konunun", "konusunu", "seçili",
    "özetle", "özetleyin", "özet", "özetini", "kısa", "soru", "sorusu", "sor",
    "test", "vaka", "örnek", "rakam", "rakamları", "sayı", "sayıları", "sayısal",
    "süre", "süreleri", "sınır", "değer", "değerleri", "verileri", "veri", "kritik",
    "temel", "tuzak", "tuzakları", "karşılaştır", "karşılaştırın", "karıştırılan",
    "benzer", "kavramları", "ayrım", "ayrımlar", "ayrımları", "fark", "farkları",
    "çeldirici", "sık", "neler", "nelerdir", "gaziödm", "tarzı", "sınav", "sınavda",
    "sınavı", "göster", "gösterin", "listele", "listeleyin", "çıkar", "çıkarın",
    "hakkında", "hazırla", "hazırlayın", "açıkla", "açıklayın", "anlat", "seçenekli",
    "bir", "eşikleri", "eşik", "noktaları", "ver", "yap", "sorulur", "başka", "yeni",
  ]);

  const domainWords = q
    .replace(/[?!.,;:()–—-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stopWords.has(w));

  const wantsExplicitCurrentTopic =
    q.includes("bu konu") || q.includes("seçili konu") || q.includes("konunun");

  if (domainWords.length > 0 && !wantsExplicitCurrentTopic) {
    const scoreText = (text: string) => {
      const hay = text.toLocaleLowerCase("tr-TR");
      return domainWords.reduce((acc, w) => (hay.includes(w) ? acc + 1 : acc), 0);
    };

    const matchedCards = FLASHCARDS.map((c) => ({
      c,
      score: scoreText(`${c.front} ${c.back} ${c.detail}`),
    }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.c);

    const matchedTopics = TOPICS.map((t) => ({
      t,
      score: scoreText(`${t.title} ${t.subtitle} ${t.summary} ${t.keyPoints.join(" ")}`),
    }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.t);

    const matchedQuestions = QUESTIONS.map((item) => ({
      item,
      score: scoreText(`${item.stem} ${item.explanation} ${item.legalOrClinicalRef}`),
    }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 1)
      .map((x) => x.item);

    if (matchedCards.length > 0 || matchedTopics.length > 0) {
      const parts: string[] = [];
      if (matchedTopics.length > 0) {
        parts.push(
          `**${matchedTopics[0].title}**\n${matchedTopics[0].summary}\n\n` +
            matchedTopics[0].keyPoints
              .slice(0, 4)
              .map((kp) => `• ${kp}`)
              .join("\n")
        );
      }
      if (matchedCards.length > 0) {
        parts.push(
          `**Sayısal & Klinik Kartlar:**\n` +
            matchedCards
              .map((c) => `• **${c.front}:** ${c.back} (${c.detail})`)
              .join("\n")
        );
      }
      if (matchedQuestions.length > 0) {
        const mq = matchedQuestions[0];
        parts.push(
          `**İlgili Değerlendirme Notu (${mq.legalOrClinicalRef}):**\n${mq.explanation}`
        );
      }
      return {
        reply: parts.join("\n\n"),
        relatedTopicIds: matchedTopics.map((t) => t.id),
        suggestedPrompts: [
          "Bu konudan 5 seçenekli bir örnek soru hazırla",
          "Sık karıştırılan değerleri karşılaştır",
          "2 Nisan 2026 yeni eğitim yönetmeliği neleri değiştirdi?",
        ],
      };
    }
  }

  const topicQuestions = getQuestionsByTopic(topic.id);
  const topicCards = FLASHCARDS.filter((f) => f.topicId === topic.id);
  const relatedComparisons = COMPARISONS.filter((c) =>
    c.relatedTopicIds.includes(topic.id)
  );

  // 1. User wants a quiz/question on the selected topic
  if (
    q.includes("soru") ||
    q.includes("test") ||
    q.includes("vaka") ||
    q.includes("örnek") ||
    q.includes("nasıl sorulur")
  ) {
    const pool = topicQuestions.length > 0 ? topicQuestions : QUESTIONS;
    const sample = pool[Math.abs(turnIndex) % pool.length];
    const letters = ["A", "B", "C", "D", "E"];
    const opts = sample.options
      .map((opt, idx) => `${letters[idx]}) ${opt}`)
      .join("\n");
    return {
      reply: `**${topic.title}** konusunda GAZİÖDM düzeyinde örnek bir soru (${sample.tag}):\n\n${sample.stem}\n\n${opts}\n\n---\n**Doğru Yanıt:** ${letters[sample.correctIndex]}) ${sample.options[sample.correctIndex]}\n**Gerekçe:** ${sample.explanation}\n**Dayanak:** ${sample.legalOrClinicalRef}`,
      relatedTopicIds: [topic.id],
      suggestedPrompts: [
        "Bu konudan başka bir örnek soru daha göster",
        "Bu konudaki temel sayısal verileri özetle",
        "Sık karıştırılan ayrımları karşılaştır",
      ],
    };
  }

  // 2. User asks for numbers / thresholds / summary / cheat sheet for selected topic
  if (
    q.includes("rakam") ||
    q.includes("sayı") ||
    q.includes("süre") ||
    q.includes("sınır") ||
    q.includes("değer") ||
    q.includes("özet") ||
    q.includes("kısa")
  ) {
    const bullets = topic.keyPoints.map((k) => `• ${k}`).join("\n");
    const cardsText =
      topicCards.length > 0
        ? `\n\n**Sayısal ve Klinik Kart Özeti:**\n${topicCards
            .slice(0, 4)
            .map((c) => `• **${c.front}:** ${c.back}`)
            .join("\n")}`
        : "";
    return {
      reply: `**${topic.title}** başlığında bilinmesi gereken temel noktalar:\n\n${bullets}${cardsText}`,
      relatedTopicIds: [topic.id],
      suggestedPrompts: [
        "Bu konudan 5 seçenekli bir örnek soru hazırla",
        "Sık karıştırılan ayrımları karşılaştır",
        "Konunun kısa özetini çıkar",
      ],
    };
  }

  // 3. User asks about traps / comparisons for selected topic
  if (
    q.includes("tuzak") ||
    q.includes("ayrım") ||
    q.includes("karıştır") ||
    q.includes("karşılaştır") ||
    q.includes("fark") ||
    q.includes("çeldirici")
  ) {
    if (relatedComparisons.length > 0) {
      const cmp = relatedComparisons[Math.abs(turnIndex) % relatedComparisons.length];
      const rows = cmp.rows
        .slice(0, 5)
        .map((r) => `• **${r[0]}:** ${r.slice(1).join(" · ")}`)
        .join("\n");
      return {
        reply: `**${cmp.title}**\n\n${cmp.summary}\n\n${rows}\n\n**Sık Karıştırılan Ayrım:** ${cmp.examTrap}${
          cmp.mnemonic ? `\n**Özet Hatırlatma:** ${cmp.mnemonic}` : ""
        }`,
        relatedTopicIds: cmp.relatedTopicIds,
        suggestedPrompts: [
          "Bu konudan 5 seçenekli bir örnek soru hazırla",
          "Bu konudaki temel sayısal eşikleri listele",
        ],
      };
    }
    const callout = topic.callouts?.[0];
    return {
      reply: `**${topic.title}** konusunda sık karıştırılan temel noktalar:\n\n${
        callout
          ? `**${callout.title}:** ${callout.body}\n\n`
          : ""
      }${topic.keyPoints.map((p) => `• ${p}`).join("\n")}`,
      relatedTopicIds: [topic.id],
      suggestedPrompts: [
        "Bu konudan 5 seçenekli bir örnek soru hazırla",
        "Konunun kısa özetini çıkar",
      ],
    };
  }

  // Fallback: comprehensive briefing on currently selected topic
  return {
    reply: `**${topic.title}** (${topic.subtitle})\n\n${topic.summary}\n\n**Konunun Temel Noktaları:**\n${topic.keyPoints
      .map((k) => `• ${k}`)
      .join("\n")}\n\nBu konuyu pekiştirmek için örnek soru, sayısal eşik özeti ya da benzer kavramlar arası karşılaştırma isteyebilirsiniz.`,
    relatedTopicIds: [topic.id],
    suggestedPrompts: [
      "Bu konudan 5 seçenekli bir örnek soru hazırla",
      "Bu konudaki süre ve sınır değerleri özetle",
      "Sık karıştırılan ayrımları karşılaştır",
    ],
  };
}
