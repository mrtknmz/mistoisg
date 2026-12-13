import { GoogleGenAI, Modality, Type, type Session } from "@google/genai";
import { TOPICS, TOPIC_BY_ID } from "@/data";
import { LESSON_REFERENCES } from "@/data/lessonReferences";
import type { Topic } from "@/types/study";

const MODEL = "gemini-4-live";
const ANSWER_FUNCTION = "goster";
const TIMEOUT_MS = 35_000;

const STOP_WORDS = new Set([
  "bana", "bunu", "bunun", "ders", "dersin", "gore", "icin", "kadar", "konu",
  "konuda", "konudaki", "konudan", "konunun", "karsilastir", "kisaca", "nasil",
  "nedir", "nelerdir", "ornegi", "ornek", "ozet", "ozetle", "soru", "sorusu",
  "sure", "sureleri", "temel", "vaka", "veya",
]);

function fold(text: string) {
  return text.toLocaleLowerCase("tr-TR").replaceAll("ı", "i")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function words(text: string) {
  return [...new Set(fold(text).match(/[a-z0-9]+/g) ?? [])]
    .filter((word) => word.length >= 3 && !STOP_WORDS.has(word));
}

function lessonSections(topic: Topic) {
  return [
    ...topic.paragraphs,
    ...topic.keyPoints,
    ...(topic.callouts ?? []).map((callout) => `${callout.title} — ${callout.body}`),
    ...(topic.tables ?? []).flatMap((table) => table.rows.map((row) =>
      `${table.title}${table.caption ? ` (${table.caption})` : ""} — ${table.headers.map((label, index) => `${label}: ${row[index]}`).join(" | ")}`
    )),
  ];
}

function studyContext(question: string, topicId: string, previousQuestion: string) {
  const selected = TOPIC_BY_ID[topicId];
  const searchWords = words(question);
  const earlierWords = words(previousQuestion);
  const scopeSelected = /\b(?:bu|secili) (?:konu\w*|ders\w*)/.test(fold(question));
  const score = (text: string) => {
    const normalized = fold(text);
    return searchWords.filter((word) => normalized.includes(word)).length * 3
      + earlierWords.filter((word) => normalized.includes(word)).length;
  };

  const ranked = (scopeSelected ? [selected] : TOPICS).map((topic) => {
    const sections = lessonSections(topic).map((text) => ({ text, score: score(text) }))
      .sort((left, right) => right.score - left.score);
    return {
      topic,
      score: score(`${topic.title} ${topic.subtitle}`) * 2 + (sections[0]?.score ?? 0)
        + (topic.id === topicId ? 1 : 0),
      sections,
    };
  }).sort((left, right) => right.score - left.score);
  const best = ranked[0];

  return ranked.filter((entry) => entry.score >= best.score * 0.6)
    .slice(0, 3).map(({ topic, sections }, index) => ({
      id: topic.id,
      title: topic.title,
      summary: topic.summary,
      sections: sections.slice(0, index === 0 ? 12 : 6).map(({ text }) => text),
      sources: (LESSON_REFERENCES[topic.id] ?? []).map(({ label }) => label),
    }));
}

const INSTRUCTIONS = [
  "MistoİSG'de 13 Aralık 2026 İşyeri Hekimliği sınavına hazırlanan bir hekimle çalışıyorsun.",
  "Mevzuat kesimi 1 Eylül 2026'da yürürlükte olan hükümler. JSON içinde sağlanan ders ve ek tablolara dayan.",
  "Türkiye mevzuatını eski metinlerden, yabancı kılavuzlardan ve geçiş tarihlerinden ayır. Sayı, birim, kapsam ve istisnaları birlikte açıkla. Belirsiz bir kuralı kesinleştirme.",
  "33212 sayılı düzenlemedeki işe başlama eğitiminin asgari süresini iki saat diye yaz. Temel eğitim ve tekrarı için kullanılan ders saati birimini işe başlama eğitimine uygulama.",
  "Doğal Türkçeyle doğrudan anlat. Öğrenci isterse dersteki bilgilere dayalı özgün alıştırma oluştur ve verilen örnek varsayımları açıkça belirt.",
  "Ders dayanağı bulunmuyorsa bunu belirt. Bağlantı, madde, tıbbi öneri, sınav sorusu veya kaynak uydurma. Gerçek kişilere tanı ve tedavi önerme.",
  "Öğrenciye en çok 100 sözcükle yanıt ver. Yanıtı goster işlevine yaz ve yalnızca yararlandığın ders kimliklerini seç. Kaynak yoksa boş dizi ver.",
].join("\n");

export function askGeminiTutor(
  apiKey: string,
  question: string,
  topicId: string,
  previousQuestion: string,
  signal: AbortSignal
): Promise<{ reply: string; relatedTopicIds: string[] } | null> {
  const lessons = studyContext(question, topicId, previousQuestion);
  const allowedIds = lessons.map(({ id }) => id);
  const ai = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });

  return new Promise((resolve) => {
    let session: Session | undefined;
    let finished = false;
    let transcript = "";
    const stop = () => finish(null);
    const timer = setTimeout(stop, TIMEOUT_MS);

    function finish(answer: { reply: string; relatedTopicIds: string[] } | null) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", stop);
      const trainingUnitMismatch = allowedIds.includes("M01-T05") && answer
        && /(?:işe başlama eğitimi)[^.!?]{0,130}(?:2|iki) ders saati/i.test(answer.reply);
      resolve(trainingUnitMismatch ? null : answer);
      session?.close();
    }

    if (signal.aborted) {
      stop();
      return;
    }
    signal.addEventListener("abort", stop, { once: true });

    void ai.live.connect({
      model: MODEL,
      config: {
        responseModalities: [Modality.AUDIO],
        outputAudioTranscription: {},
        systemInstruction: INSTRUCTIONS + "\n\nDersler:\n" + JSON.stringify(lessons),
        tools: [{
          functionDeclarations: [{
            name: ANSWER_FUNCTION,
            description: "Ders dayanaklarıyla birlikte yazılı Türkçe çalışma yanıtını gösterir.",
            parameters: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING, description: "Türkçe yanıtın tam metni." },
                lessonIds: { type: Type.ARRAY, items: { type: Type.STRING, enum: allowedIds } },
              },
              required: ["text", "lessonIds"],
            },
          }],
        }],
      },
      callbacks: {
        onmessage(message) {
          const content = message.serverContent;
          transcript += content?.outputTranscription?.text ?? "";
          const output = message.toolCall?.functionCalls?.find(({ name }) => name === ANSWER_FUNCTION)?.args;
          if (output) {
            const reply = typeof output.text === "string" ? output.text.trim() : "";
            const ids: unknown[] = Array.isArray(output.lessonIds) ? output.lessonIds : [];
            const relatedTopicIds = allowedIds.filter((id) => ids.includes(id));
            const valid = reply && reply.length <= 3600 && Array.isArray(output.lessonIds)
              && ids.every((id) => typeof id === "string" && allowedIds.includes(id));
            finish(valid ? { reply, relatedTopicIds } : null);
          } else if (content?.outputTranscription?.finished || content?.turnComplete) {
            const reply = transcript.trim();
            finish(reply && reply.length <= 3600
              ? { reply, relatedTopicIds: allowedIds.slice(0, 2) }
              : null);
          }
        },
        onerror: stop,
        onclose: stop,
      },
    }).then((connection) => {
      if (finished) {
        connection.close();
        return;
      }
      session = connection;
      const previous = previousQuestion ? `\nÖnceki sorum: ${previousQuestion}` : "";
      connection.sendRealtimeInput({
        text: `Seçili ders: ${TOPIC_BY_ID[topicId].title}.${previous}\nSorum: ${question}`,
      });
    }).catch(stop);
  });
}
