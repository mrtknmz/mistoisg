import fs from "fs";
import path from "path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = path.join(root, "src/data");

const read = (f) => fs.readFileSync(path.join(dataDir, f), "utf8");

const topicFiles = ["topics-part1.ts", "topics-part2.ts", "topics-part3.ts"];
const qFiles = [
  "questions-part1.ts",
  "questions-part2.ts",
  "questions-part3.ts",
  "questions-part4.ts",
  "questions-part5.ts",
  "questions-part6.ts",
  "questions-part7.ts",
];
const metaFiles = ["comparisons.ts", "flashcards.ts", "index.ts", "chapters.ts", "exams.ts"];
const allDataFiles = [...topicFiles, ...qFiles, ...metaFiles];

const allTopicsText = topicFiles.map(read).join("\n");
const allQuestionsText = qFiles.map(read).join("\n");
const allDataText = allDataFiles.map(read).join("\n");

const results = [];
const gate = (id, name, pass, detail = "") => {
  results.push({ id, name, pass, detail });
};

// ===== SECTION 1: STRUCTURE & COMPLETENESS (Gates 1-10) =====
let topicCount = 0;
const missingTopicFields = [];
const longParas = [];
const semiParas = [];
const longSents = [];
const topicIds = new Set();

for (const f of topicFiles) {
  const txt = read(f);
  const blocks = txt.split(/\n  \{\n    id: "/).slice(1);
  for (const b of blocks) {
    topicCount++;
    const id = b.slice(0, b.indexOf('"'));
    topicIds.add(id);
    for (const req of ["paragraphs: [", "keyPoints: [", "tables: [", "callouts: [", "goals: ["]) {
      if (!b.includes(req)) missingTopicFields.push(`${id} missing ${req}`);
    }
    const pm = b.match(/paragraphs: \[\n([\s\S]*?)\n    \],/);
    if (pm) {
      const paras = [...pm[1].matchAll(/      "([\s\S]*?)",/g)].map((m) => m[1]);
      paras.forEach((p, idx) => {
        const words = p.trim().split(/\s+/).length;
        const semis = (p.match(/;/g) || []).length;
        if (words > 170) longParas.push(`${id} p${idx}:${words}w`);
        if (semis >= 4) semiParas.push(`${id} p${idx}:${semis};`);
        const sents = p.split(/(?<=[.!?])\s+/);
        sents.forEach((s, si) => {
          const sw = s.trim().split(/\s+/).length;
          if (sw > 55) longSents.push(`${id} p${idx}s${si}:${sw}w`);
        });
      });
    }
  }
}

gate(1, "60 unique topics loaded", topicCount === 60 && topicIds.size === 60, `count=${topicCount}`);
gate(2, "All 60 topics have paragraphs/keyPoints/tables/callouts/goals", missingTopicFields.length === 0, missingTopicFields.join(", "));
gate(3, "Zero mega-paragraphs (>170 words) in lessons", longParas.length === 0, longParas.join(", "));
gate(4, "Zero semicolon-packed paragraphs (>=4 ';') in lessons", semiParas.length === 0, semiParas.join(", "));
gate(5, "Zero overly long sentences (>55 words) in lessons", longSents.length === 0, longSents.join(", "));

// Parse questions via regex/eval-safe extraction
const questions = [];
for (const f of qFiles) {
  const txt = read(f);
  const blocks = txt.split(/\n  \{\n    id: "/).slice(1);
  for (const b of blocks) {
    const id = b.slice(0, b.indexOf('"'));
    const topicId = (b.match(/topicId: "([^"]+)"/) || [])[1];
    const chapterId = (b.match(/chapterId: "([^"]+)"/) || [])[1];
    const correctIndex = Number((b.match(/correctIndex: (\d)/) || [])[1]);
    const stem = (b.match(/stem:\s*\n?\s*"([\s\S]*?)",\n\s*options:/) || [])[1] || "";
    const optBlock = (b.match(/options: \[\n([\s\S]*?)\n    \],/) || [])[1] || "";
    const options = [...optBlock.matchAll(/      "([\s\S]*?)",/g)].map((m) => m[1]);
    const explanation = (b.match(/explanation:\s*\n?\s*"([\s\S]*?)",\n\s*legalOrClinicalRef:/) || [])[1] || "";
    questions.push({ id, f, topicId, chapterId, correctIndex, stem, options, explanation });
  }
}

const qById = Object.fromEntries(questions.map((q) => [q.id, q]));
const invalidQTopic = questions.filter((q) => !topicIds.has(q.topicId)).map((q) => q.id);
const badOptCount = questions.filter((q) => q.options.length !== 5).map((q) => q.id);
const dupOpts = questions.filter((q) => new Set(q.options.map((o) => o.toLowerCase().trim())).size !== 5).map((q) => q.id);

gate(6, "450 unique questions loaded", questions.length === 450 && Object.keys(qById).length === 450, `count=${questions.length}`);
gate(7, "All 450 questions have 5 distinct options and valid topicIds", invalidQTopic.length === 0 && badOptCount.length === 0 && dupOpts.length === 0, `badTopic=${invalidQTopic.length} badOpt=${badOptCount.length} dupOpt=${dupOpts.length}`);

// Parse exams
const examsTxt = read("exams.ts");
const examBlocks = examsTxt.split(/\n  \{\n    id: "/).slice(1);
const seenExamQs = new Set();
let examOverlap = 0;
const examDistIssues = [];
const examRunIssues = [];

for (const eb of examBlocks) {
  const eid = eb.slice(0, eb.indexOf('"'));
  const qIds = [...eb.matchAll(/"(Q\d{3})"/g)].map((m) => m[1]);
  const counts = [0, 0, 0, 0, 0];
  let maxRun = 1, curRun = 1, maxStep = 1, curStep = 1;
  qIds.forEach((qid, idx) => {
    if (seenExamQs.has(qid)) examOverlap++;
    seenExamQs.add(qid);
    const ci = qById[qid]?.correctIndex;
    counts[ci]++;
    if (idx > 0) {
      const prev = qById[qIds[idx - 1]]?.correctIndex;
      if (ci === prev) { curRun++; maxRun = Math.max(maxRun, curRun); } else curRun = 1;
      if ((ci - prev + 5) % 5 === 1) { curStep++; maxStep = Math.max(maxStep, curStep); } else curStep = 1;
    }
  });
  if (qIds.length !== 50 || counts.some((c) => c !== 10)) examDistIssues.push(`${eid}:${qIds.length}[${counts}]`);
  if (maxRun > 2 || maxStep > 3) examRunIssues.push(`${eid}:run=${maxRun},step=${maxStep}`);
}

const globalCounts = [0, 0, 0, 0, 0];
questions.forEach((q) => globalCounts[q.correctIndex]++);

gate(8, "9 mock exams × 50 questions = 450/450 zero overlap", examBlocks.length === 9 && seenExamQs.size === 450 && examOverlap === 0, `exams=${examBlocks.length} unique=${seenExamQs.size} overlap=${examOverlap}`);
gate(9, "Exact [10,10,10,10,10] per exam & [90,90,90,90,90] global", examDistIssues.length === 0 && globalCounts.every((c) => c === 90), `global=[${globalCounts}] issues=${examDistIssues.join(";")}`);
gate(10, "Answer key streaks maxRun<=2 & maxAscSeq<=3 (<=2 steps) across all 8 exams", examRunIssues.length === 0, examRunIssues.join("; "));

// Flashcards & Comparisons
const fcTxt = read("flashcards.ts");
const fcBlocks = fcTxt.split(/\n  \{\n    id: "/).slice(1);
const fcIds = fcBlocks.map((b) => b.slice(0, b.indexOf('"')));
const cmpTxt = read("comparisons.ts");
const cmpBlocks = cmpTxt.split(/\n  \{\n    id: "/).slice(1);
const chapTxt = read("chapters.ts");
const chapWeights = [...chapTxt.matchAll(/examWeightLabel: "~%(\d+)/g)].map((m) => Number(m[1]));
const chapWeightSum = chapWeights.reduce((a, b) => a + b, 0);

gate(11, "225 sequential flashcards (FC001-FC225)", fcBlocks.length === 225 && fcIds[0] === "FC001" && fcIds[224] === "FC225", `count=${fcBlocks.length}`);
gate(12, "40 structured comparison tables", cmpBlocks.length === 40, `count=${cmpBlocks.length}`);
gate(13, "12 chapters examWeightLabels sum exactly to 100%", chapWeights.length === 12 && chapWeightSum === 100, `sum=${chapWeightSum}% [${chapWeights}]`);

// ===== SECTION 2: PSYCHOMETRICS (Gates 14-20) =====
const lenSkew145 = [];
const lenSkew135 = [];
const multiPoisoned = [];
const absRe = /\b(yalnızca|sadece|hiçbir|mutlaka|tamamen|kesinlikle|tek başına|istisnasız|her koşulda)\b/i;

for (const q of questions) {
  const keyLen = q.options[q.correctIndex].length;
  const distLens = q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length);
  const avgDist = distLens.reduce((a, b) => a + b, 0) / distLens.length;
  const ratio = keyLen / avgDist;
  if (ratio > 1.45) lenSkew145.push(`${q.id}(${ratio.toFixed(2)})`);
  if (ratio > 1.36) lenSkew135.push(`${q.id}(${ratio.toFixed(2)})`);
  const distAbs = q.options.filter((o, i) => i !== q.correctIndex && absRe.test(o)).length;
  const keyAbs = absRe.test(q.options[q.correctIndex]);
  if (distAbs >= 2 && !keyAbs) multiPoisoned.push(`${q.id}(${distAbs})`);
}

gate(14, "Zero severe option length skew (>1.45)", lenSkew145.length === 0, lenSkew145.join(", "));
gate(15, "Zero moderate option length skew (>1.36)", lenSkew135.length === 0, lenSkew135.join(", "));
gate(16, "Zero multi-poisoned absolute-cue distractors (>=2 in distractors, 0 in key)", multiPoisoned.length === 0, multiPoisoned.join(", "));

// Check duplicate / near-duplicate question stems
const stemWords = (s) => new Set(s.toLowerCase().replace(/[^a-zçğıöşü0-9\s]/gi, " ").split(/\s+/).filter((w) => w.length >= 4));
const highDupStems = [];
const qWordSets = questions.map((q) => ({ id: q.id, ws: stemWords(q.stem) }));
for (let i = 0; i < qWordSets.length; i++) {
  for (let j = i + 1; j < qWordSets.length; j++) {
    const a = qWordSets[i].ws, b = qWordSets[j].ws;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    const union = a.size + b.size - inter;
    const jac = union ? inter / union : 0;
    if (jac >= 0.55) highDupStems.push(`${qWordSets[i].id}-${qWordSets[j].id}(${(jac * 100).toFixed(0)}%)`);
  }
}
gate(17, "Zero high-overlap duplicate question stems (Jaccard >=55%)", highDupStems.length === 0, highDupStems.join(", "));

// Check banned words / absurd leftovers
const bannedLegacy = [
  [/Grup 5\b/g, "fake Grup 5"],
  [/Belediye Zabıta/gi, "absurd Zabıta"],
  [/makine ve forklift operatörlerinin alkol/gi, "stale Q310 forklift"],
  [/ve BAL kontrendikasyonlarını ölçer/gi, "false Exam VIII BAL"],
  [/üç temel ILO İSG sözleşmesi/gi, "FC182 temel ILO"],
  [/makine, malzeme.*hacimleri|makine hacmi dâhil/gi, "repealed 1974 makine hacmi"],
  [/Çalışma Koşulu B gereklerine|Koşulu B'ye göre düzenlenip fetüs|Hamileler Koşul B/gi, "false RGY m12 Koşul B"],
  [/28678[^\n.;]{0,100}m\.13\/2[^\n.;]{0,120}teslim (?:edilir|edilmesi)/gi, "wrong 28678 delivery article"],
  [/karbon monoksit[^.\n]{0,100}32345[^.\n]{0,160}Ek-1[^.\n]{0,150}eklenmiştir|32345[^.\n]{0,180}Ek-1[^.\n]{0,100}eklenen karbon monoksit/gi, "EU CO limits misattributed to Turkish Annex 1"],
  [/Dört Aromatik Amin/gi, "wrong 4 aromatik amin"],
  [/28532.*m\.9|en az 6 ayda bir.*kurul/gi, "wrong 28532 6 ay"],
  [/bilgi yenileme \(ilave\)/gi, "conflated bilgi yenileme (ilave)"],
  [/Sınıf II-B\s*\/\s*III/g, "vague Sınıf II-B/III"],
  [/Dersi dinle/gi, "TTS Dersi dinle"],
];
const legacyHits = [];
for (const [re, label] of bannedLegacy) {
  const m = allDataText.match(re);
  if (m) legacyHits.push(`${label}(${m.length})`);
}
gate(18, "No matching obsolete expressions from the regression list", legacyHits.length === 0, legacyHits.join(", "));

// Check TTS absent from entire src/
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
const allSrcFiles = walk(path.join(root, "src"));
const ttsHits = allSrcFiles.filter((p) => /speechSynthesis/.test(fs.readFileSync(p, "utf8")));
const lessonReader = fs.readFileSync(path.join(root, "src/app/learn/[topicId]/page.tsx"), "utf8");
const summaryPlayer = fs.readFileSync(path.join(root, "src/components/SummaryAudio.tsx"), "utf8");
const summaryPage = fs.readFileSync(path.join(root, "src/app/ozet-calisma/[slug]/page.tsx"), "utf8");
gate(19, "Lesson and summary players use recorded audio and its timings",
  ttsHits.length === 0 && lessonReader.includes('teacherAudioUrl("lessons", topic.id, "mp3")')
  && lessonReader.includes('teacherAudioUrl("lessons", topic.id, "json")')
  && summaryPlayer.includes('teacherAudioUrl("summaries", slug, "mp3")')
  && summaryPage.includes("timings[cursor]") && summaryPage.includes("recording.textSha256"),
  ttsHits.join(", "));

// Check zero '!' in prose across all data files except index.ts JS operators
const exclamFiles = allDataFiles.filter((f) => f !== "index.ts").filter((f) => read(f).includes("!"));
gate(20, "Zero exclamation marks ('!') in educational prose", exclamFiles.length === 0, exclamFiles.join(", "));

// ===== SECTION 3: TDK, SUBSCRIPTS & SCIENTIFIC TYPOGRAPHY (Gates 21-30) =====
const typoChecks = [
  [21, "Zero unsubscripted chemical/dose symbols (LD50/CS2/H2S/CCl4/PM10/PM2,5/beta-2)", /\b(LD50|CS2|H2S|CCl4|PM10|PM2,5)\b|beta-2 mikroglobulin|\(B12\)/g],
  [22, "Zero '°C' missing preceding space", /\d°C/g],
  [23, "Zero lowercase '100 ml' (standardized SI 'mL')", /\b100 ml\b/g],
  [24, "Zero 'pnömonitisi' / 'alveolar' / 'diapazon' / 'immünglobulin' / 'Bagassozis' / 'Perkloretilen' / 'glop'", /\b(pnömonitisi|alveolar|diapazon|immünglobulin|Bagassozis|Perkloretilen|glop)\b/gi],
  [25, "Zero 'işbirliği' / 'işkolu' / 'havayolu' / 'eşzamanlı' / 'doğalgaz' / 'kötüniyet' / 'önyargı'", /\b(işbirliği|işbirliğini|işkolu|işkolları|işkollarında|işkollarındaki|havayolu|eşzamanlı|doğalgaz|kötüniyet|önyargı)\b/gi],
  [26, "Zero circumflex/TDK errors (hali/halinde/halde/hâlsizlik/resmi/hükümet/vekaleten/sanayiinde/ventilatuar/respiratuar)", /\b(hali|halinde|halde|hâlsizlik|resmi|hükümet|vekaleten|sanayiinde|ventilatuar|respiratuar)\b/gi],
  [27, "Zero 'formik asite' / 'oksalik asite' / 'karbondioksit' / 'karbonmonoksit' / 'gazyağı'", /\b(formik asite|oksalik asite|karbondioksit|karbonmonoksit|gazyağı)\b/gi],
  [28, "Zero informal 'isteyebilirsin' or English 'max' / '(inhalable)'", /\bisteyebilirsin\b|\(inhalable\)|\btek yılda max\b/gi],
  [29, "Zero '85 dB'in' Turkish vowel harmony error", /85 dB'in/g],
  [30, "Zero AI slop / meta-talk in data files", /\b(yapay zeka|bu platformda|aşağıdaki tabloda göreceğiniz üzere|harika bir soru)\b/gi],
];
for (const [id, name, re] of typoChecks) {
  const hits = [];
  for (const f of allDataFiles) {
    const m = read(f).match(re);
    if (m) hits.push(`${f}:${m.length}[${[...new Set(m)].slice(0, 3).join("/")}]`);
  }
  gate(id, name, hits.length === 0, hits.join(", "));
}

// ===== SECTION 4: 2026 GAZİÖDM SYLLABUS TOPICS (Gates 31-50) =====
const syllabusGates = [
  [31, "32345 RG (20.10.2023) Ek-1 + AB 2017/164 CO (20/100 ppm) & SEA/CLP Alevlenir Sıvı Kat 1–3", /32345.*0,5 ppm|2017\/164.*20/s, /Kategori 1.*<23|Kat 1.*<23/s],
  [32, "7578 Kanun (1 Mayıs 2026): Analık 24/26 hf, Babalık 10 gün, Koruyucu aile 10 gün ücretsiz (m.74)", /7578/i, /koruyucu aile.*10 gün ücretsiz/i],
  [33, "7553 Kanun (14 Temmuz 2025): Turizm konaklama hafta tatili 4 gün içinde", /7553/i, /4 gün içinde/i],
  [34, "33212 RG (2 Nisan 2026): ≥2 sa yüz yüze işe başlama, 60 puan, tekrar ≥8 sa, bilgi yenileme m.18", /33212/i, /bilgi yenileme eğitimi/i],
  [35, "33316 RG (21 Temmuz 2026): Yeraltı kömürde yedek havalandırma fanı (ayda 1 test) & iş durdurma", /33316/i, /30 Haziran 2027/i],
  [36, "28532 RG m.5/2 (birden çok kurul 3 ayda bir) & 28678 RG m.9/3 (biyolojik teslim İl Müdürlüğü)", /3 ayda bir/i, /28678.*9\/3|m\.9\/3/i],
  [37, "Radyasyon 23999 m.10, 33109 sonrası NDK doz hükümleri ve ALARA", /33109[^\n]{0,140}NDK/i, /ALARA/i],
  [38, "İşyeri tıbbi acilleri: ERC 2025 erişkin anafilaksi, epilepsi, hipoglisemi ve FAST", /ERC 2025.{0,100}0,5 mg/i, /FAST/],
  [39, "KETEM Ulusal Kanser Taramaları (Meme 40–69, Serviks 30–65, Kolorektal 50–70)", /KETEM/i, /40–69.*30–65.*50–70/s],
  [40, "Kronik hastalık taramaları (metabolik sendrom, HbA1c ve sistolik veya diyastolik hipertansiyon eşiği)", /Metabolik[\s\S]*HbA1c ≥%6,5|HbA1c ≥%6,5[\s\S]*Metabolik/i, /sistolik basıncın en az 140 veya diyastolik basıncın en az 90/i],
  [41, "6356 TİS barajları (%1, %50+1/%40, 1–3 yıl) & 4857 m.29 toplu işçi çıkarma", /6356/i, /301/],
  [42, "5510 m.17 günlük kazanç (12 ay/son 3 ay/<180 gün) & 1475 m.14 tüm kıdem hâlleri", /180 gün/i, /1475/],
  [43, "4857 m.41/9 yeraltı maden %100 fazla çalışma & m.13 kısmi süreli 2/3 & 4447 kısa çalışma", /%100/i, /4447/],
  [44, "28812 RG m.7 komisyon toplantısı ve m.11 okuyucu değerlendirmesi", /Tozla Mücadele Komisyonu/i, /yılda.*2|iki kez/i],
  [45, "Toksikoloji: IDLH, MAK, BMD, UF, LD₅₀ & 28733 Ek-2 haftalık 40 saat TWA 0,075 mg/m³", /IDLH/i, /haftalık 40 saat/i],
  [46, "Güvenlik Kültürü (Hudson, Bradley, Buzdağı 1:4) & Etik (Beauchamp-Childress, Helsinki, KVKK m.6)", /Hudson/i, /Beauchamp/i],
  [47, "Kök Neden Yöntemleri (5 Neden, Ishikawa Balık Kılçığı, Bow-Tie) & TS EN 2'de E Sınıfı Yok", /Ishikawa/i, /Bow-Tie/i],
  [48, "KKD EN Standartları (EN 397, EN 166, EN 388, EN ISO 374, EN ISO 20345 S3) & 28762 Ek-5 şeritler", /EN 397/i, /EN ISO 20345/i],
  [49, "6331 m.29 BEKRA ve turnike uygulama zamanının kaydı", /m\.29/i, /turnike.{0,190}uygulama saati kaydedilir/i],
  [50, "Aydınlatma birimleri (Lümen, Kandela, Lüks, kamaşma) & Ek-2 B1 (prekanseröz 2 ay, kanser 5 yıl)", /Kandela/i, /prekanseröz.*2 ay/i],
];

for (const [id, name, re1, re2] of syllabusGates) {
  const ok = re1.test(allTopicsText) && re2.test(allTopicsText);
  gate(id, name, ok, ok ? "PRESENT" : `MISSING(${!re1.test(allTopicsText) ? "part1" : ""}${!re2.test(allTopicsText) ? " part2" : ""})`);
}

const summaryText = read("summaryLessons.ts");
const questionText = id => qById[id]?.explanation ?? "";

gate(51, "Maden planı ve tatbikatı altı aylık Ek-1 kuralıyla anlatılır",
  /Plan altı ayda bir yenilenir, tatbikat en geç altı ayda bir/.test(allTopicsText)
    && /plan altı ayda bir yenilenir, tatbikat en geç altı ayda bir/.test(summaryText));
gate(52, "Maden H₂S sekiz saatlik sınırı ve metanda M1 istisnası soru çözümünde korunur",
  /20 ppm.{0,65}sekiz saatlik çalışma/.test(questionText("Q190"))
    && /%1,5 aşıldığında M1 kategorisi hariç/.test(questionText("Q191")));
gate(53, "Grev ve lokavt tablosunda 6356 m.62/1 için AYM iptali bulunur",
  /bankacılık ve şehir içi toplu taşımaya ilişkin ibareleri iptal etmiştir \(E\.2013\/1, K\.2014\/161\)/.test(allTopicsText)
    && /strikeDecision/.test(summaryText));
gate(54, "250 gram yemek örneği öneri, 72 saat uygun saklama yükümlülüğüdür",
  /72 saat saklar\. Bakanlık prosedüründe 250 gram önerilen miktardır/.test(allTopicsText)
    && !/en az 250 g şahit numune/.test(allDataText));
gate(55, "Yanıtsız erişkinde 112 çağrısı solunum değerlendirmesinden önce gelir",
  /yanıtsız erişkin için 112 gecikmeden aranır\. Bağlantı kurulurken solunum/.test(allTopicsText)
    && /yanıtsız erişkin için 112 hemen aranır\. Bağlantı kurulurken solunuma/.test(summaryText));
gate(56, "Maden sorusu 1 Eylül 2026 yürürlük kesimine göre yanıtlanır",
  /1 Eylül 2026’da yürürlükte olan hükümlere/.test(qById.Q329?.stem ?? "")
    && qById.Q329?.options[qById.Q329?.correctIndex] === "Ayda bir · Yeni bent henüz uygulanmaz");
gate(57, "Grup 4 tanımı ile 15 ve 40 yıllık biyolojik kayıt süreleri tutarlı",
  /etkili korunma ve tedavi yöntemi bulunmayan/.test(allTopicsText)
    && /m\.13\/2 ve m\.16\/5 uyarınca en az 15 yıl, özel enfeksiyon durumlarında en az 40 yıl/.test(allTopicsText)
    && /etkili korunma ve tedavi yöntemi bulunmayan/.test(qById.Q111?.options[qById.Q111?.correctIndex] ?? ""));
gate(58, "5510 tavanı ve 33116 ekipman tablosu doğru kapsamda",
  /180 günden az kısa vadeli primde, iş kazası ve meslek hastalığı dâhil dört geçici ödenek/.test(allTopicsText)
    && /LPG tankında emniyet valfinin test süresini ilgili standart belirler/.test(allTopicsText)
    && !/Kapsam içi tüpler: 3 yıl|Kapsam içi dikişli-dikişsiz tüp 3 yıl/.test(allDataText));
gate(59, "7538 s.K. m.18 (DSP 7 unvan) ve m.20 (OSGB 6 ay / 1 yıl askı) metin, kart ve sorularda tutarlı",
  /ebe, hemşire, sağlık memuru, acil tıp teknikeri, acil tıp teknisyeni, çevre sağlığı teknikeri veya çevre sağlığı teknisyeni/.test(allTopicsText)
    && /çevre sağlığı teknikeri ve çevre sağlığı teknisyeni/.test(fcTxt)
    && /OSGB.{0,90}(?:6|altı) ay.{0,45}(?:1|bir) yıl/.test(allTopicsText)
    && /OSGB.{0,90}(?:6|altı) ay.{0,45}(?:1|bir) yıl/.test(questionText("Q019"))
    && /OSGB.{0,90}(?:6|altı) ay.{0,45}(?:1|bir) yıl/.test(questionText("Q323")));
gate(60, "7590 s.K. m.15 (1 Ağustos 2026), 5510 m.18 (7578 24/26 hf) ve 33102 RG OED takvimi mevcut",
  /7590 s\.K\. m\.15[\s\S]{0,120}1 Ağustos 2026/.test(allTopicsText)
    && /5510 m\.18/.test(allTopicsText)
    && /33102 RG[\s\S]{0,180}500\+[\s\S]{0,60}200\+[\s\S]{0,60}100\+/.test(allTopicsText));
gate(61, "SEA/CLP Kat 3 (≥23 °C ve ≤60 °C) ve 33116 ekipman karşılaştırma başlığı tüm dosyalarda tutarlı",
  !/Kat(?:egori)?\s*3\s*\(\s*23[–-]60\s*°C/.test(allDataText)
    && !/6 Ay–1–3–10 Yıl|kapsam içi gaz tüpleri/.test(allDataText));

const psTxt = read("primarySources.ts");
const psMap = new Map();
const psDupHrefs = [];
for (const m of psTxt.matchAll(/^\s*(\w+):\s*\{\s*label:\s*"([^"]+)",\s*href:\s*"([^"]+)"\s*\}/gm)) {
  if ([...psMap.values()].includes(m[3])) psDupHrefs.push(m[1]);
  psMap.set(m[1], m[3]);
}
const sumDupSources = [];
for (const m of summaryText.matchAll(/"([a-z0-9-]+)":\s*\{[\s\S]*?sources:\s*\[([^\]]+)\]/g)) {
  const keys = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  const seen = new Set();
  for (const k of keys) {
    if (seen.has(k)) sumDupSources.push(`${m[1]}:${k}`);
    seen.add(k);
  }
}
const qRefTxt = read("questionReferences.ts");
const qRefSeen = new Set();
const qRefDups = [];
for (const m of qRefTxt.matchAll(/"(Q\d{3})"/g)) {
  if (qRefSeen.has(m[1])) qRefDups.push(m[1]);
  qRefSeen.add(m[1]);
}
const lrTxt = read("lessonReferences.ts");
const lrConstMap = new Map();
for (const m of lrTxt.matchAll(/const\s+(\w+)\s*=\s*\{[\s\S]*?href:\s*(PRIMARY_SOURCES\.(\w+)\.href|"([^"]+)")/g)) {
  lrConstMap.set(m[1], m[3] ? psMap.get(m[3]) : m[4]);
}
const lrDups = [];
for (const m of lrTxt.matchAll(/"(M\d{2}-T\d+[A-Z]?)":\s*\[([\s\S]*?)\n  \],/g)) {
  const tid = m[1], seen = new Set();
  for (const line of m[2].split(/\n/)) {
    const t = line.trim();
    if (!t) continue;
    let hrefs = [];
    const directPs = t.match(/^PRIMARY_SOURCES\.(\w+),?$/);
    const hrefPs = t.match(/href:\s*PRIMARY_SOURCES\.(\w+)\.href/);
    const hrefStr = t.match(/href:\s*"([^"]+)"/);
    if (directPs) hrefs = [psMap.get(directPs[1])];
    else if (hrefPs) hrefs = [psMap.get(hrefPs[1])];
    else if (hrefStr) hrefs = [hrefStr[1]];
    else hrefs = t.replace(/,/g, " ").split(/\s+/).filter((tok) => lrConstMap.has(tok)).map((tok) => lrConstMap.get(tok));
    for (const h of hrefs) {
      if (h && seen.has(h)) lrDups.push(`${tid}:${h}`);
      if (h) seen.add(h);
    }
  }
}
gate(62, "summaryLessons, lessonReferences, questionReferences ve primarySources içinde yineleme yok",
  psDupHrefs.length === 0 && sumDupSources.length === 0 && qRefDups.length === 0 && lrDups.length === 0,
  `ps=${psDupHrefs.length} sum=${sumDupSources.length} qref=${qRefDups.length} lref=${lrDups.length}`);

gate(63, "28709 sayılı Yönetmelikte fazla çalışma ve ön bildirim farklı maddelerdedir",
  /fazla çalışma yaptırılamaz \(m\.7\)/.test(allTopicsText)
    && /İl Müdürlüğüne yazılı bildirir \(m\.8\)/.test(allTopicsText)
    && /35–40 m \(RG’de 40 hariç\)/.test(allTopicsText));
gate(64, "Kurul sayımı, yetkili sendikanın temsilci açığı ve Konsey çağrısı",
  /öğrenci statüsündeki çırak ve stajyerlerin kurul için çalışan sayısına alınmayacağını/.test(allTopicsText)
    && /Eksik kalan sayıyı işveren, dengeli dağılım gözeterek görevlendirmeyle tamamlar/.test(allTopicsText)
    && /Konseyi’nin olağan toplantı daveti ise en az 15 gün önce/.test(summaryText));
gate(65, "Kıdem, erken doğum ve sürekli kısmi gelir güncel kapsamıyla işlenir",
  /işverenin m\.25\/II dışındaki feshi \(sağlık, zorlayıcı sebep veya gözaltı\/tutukluluk dâhil\)/.test(allTopicsText)
    && !/m\.25\/I[–-]III/.test(allDataText)
    && /Erken doğumda kullanılamayan doğum öncesi süre doğum sonrasına eklenir/.test(allTopicsText)
    && /Kısmi kayıpta bu tutar iş göremezlik derecesiyle çarpılır/.test(summaryText));
gate(66, "32345 sayılı özgün Ek-1 gaz satırları ve deri notları korunur",
  /Susuz amonyak \(NH₃\).{0,150}Deri işareti yoktur/.test(allTopicsText)
    && /Azot dioksit \(NO₂\).{0,150}Deri işareti yoktur/.test(allTopicsText)
    && /Cıva ve iki değerlikli inorganik cıva bileşikleri", "0,02 mg\/m³/.test(allTopicsText)
    && /Sodyum ve potasyum siyanit \(siyanit formunda\)", "1 mg\/m³", "5 mg\/m³"/.test(allTopicsText));
gate(67, "Atık kabı, çocuk işçi izni ve asansörün tescil öncesi kontrolü",
  /tıbbi atık torbasına konur \(29959 RG m\.10\/4\)/.test(allTopicsText)
    && /Çocuk ya da genç işçinin yararına olduğunda ve kendisi istediğinde en fazla ikiye bölünebilir/.test(allTopicsText)
    && /piyasaya arz edilmiş yeni asansörde ilk periyodik kontrol tescil başvurusundan önce/.test(allTopicsText));
gate(68, "BYKHY Ek-5/B yüksek tehlikeli yerler ve endüstriyel yapı satırları",
  /Yüksek tehlikeli yerlerde yağmurlama yoksa tek yön 10 m, iki yön 20 m ve çıkmaz koridor 10 m/.test(allTopicsText)
    && /Endüstriyel yapılarda bu üç değer yağmurlamasız 15, 30 ve 15 m, yağmurlamalı 25, 60 ve 20 m/.test(allTopicsText));

const passed = results.filter((r) => r.pass).length;
const failed = results.filter((r) => !r.pass);
console.log(`\n========== CONTENT CHECKS: ${passed}/${results.length} PASSED ==========\n`);
for (const r of results) {
  console.log(`${r.pass ? "✅" : "❌"} Gate ${String(r.id).padStart(2, "0")}: ${r.name}${r.detail ? " — " + r.detail : ""}`);
}
if (failed.length > 0) {
  console.log(`\n❌ ${failed.length} GATE(S) FAILED!`);
  process.exit(1);
} else {
  console.log("\nAll automated content checks passed.");
}
