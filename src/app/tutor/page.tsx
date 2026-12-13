"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, RotateCcw, Send, Sparkles } from "lucide-react";
import { CHAPTER_BY_ID, generateTutorReply, TOPIC_BY_ID, TOPICS } from "@/data";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  topicId?: string;
  source?: "gemini-4-live" | "lesson";
  relatedTopicIds?: string[];
  suggestedPrompts?: string[];
}

function TutorInner() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    topicParam && TOPIC_BY_ID[topicParam] ? topicParam : TOPICS[0].id
  );
  const [turnIndex, setTurnIndex] = useState(0);
  const [input, setInput] = useState("");
  const pendingRequest = useRef<AbortController | null>(null);
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Merhaba meslektaşım. Ben MistoISG Hekim Asistanı. Yukarıdan bir konu seçebilir ya da 6331, 4857, ÇASMER, 2 Nisan 2026 Eğitim Yönetmeliği, sınır değerler, pnömokonyozlar, gıda zehirlenmeleri ve klinik vakalar hakkında doğrudan soru sorabilirsin.",
      suggestedPrompts: [
        "Bu konunun çözümlü alıştırmasını göster",
        "Bu konudan 5 seçenekli bir örnek soru hazırla",
        "Bu konudaki temel süre ve sınır değerleri özetle",
        "Bu konuda sık karıştırılan ayrımlar neler?",
        "2 Nisan 2026 yeni eğitim yönetmeliği neleri değiştirdi?",
      ],
    },
  ]);

  useEffect(() => {
    if (topicParam && TOPIC_BY_ID[topicParam]) {
      setSelectedTopicId(topicParam);
      setTurnIndex(0);
    }
  }, [topicParam]);

  useEffect(() => () => pendingRequest.current?.abort(), []);

  const currentTopic = TOPIC_BY_ID[selectedTopicId] ?? TOPICS[0];

  const sendMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || pendingRequest.current) return;
    const controller = new AbortController();
    pendingRequest.current = controller;
    setSending(true);
    const previousQuestion = messages.findLast(
      (message) => message.role === "user" && message.topicId === selectedTopicId
    )?.text;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
      topicId: selectedTopicId,
    };
    setMessages((prev) => [...prev, userMsg]);
    setTurnIndex((n) => n + 1);
    if (!textToSend) setInput("");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean, topicId: selectedTopicId, previousQuestion, turnIndex }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Tutor request failed");
      const answer = await response.json();
      if (controller.signal.aborted) return;
      setMessages((prev) => [...prev, {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: answer.reply,
        source: answer.source,
        relatedTopicIds: answer.relatedTopicIds,
        suggestedPrompts: answer.suggestedPrompts,
      }]);
    } catch {
      if (controller.signal.aborted) return;
      const study = generateTutorReply(clean, selectedTopicId, turnIndex);
      setMessages((prev) => [...prev, {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: study.reply,
        source: "lesson",
        relatedTopicIds: study.relatedTopicIds,
        suggestedPrompts: study.suggestedPrompts,
      }]);
    } finally {
      if (pendingRequest.current === controller) {
        pendingRequest.current = null;
        setSending(false);
      }
    }
  };

  const resetChat = () => {
    pendingRequest.current?.abort();
    pendingRequest.current = null;
    setSending(false);
    setTurnIndex(0);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: "assistant",
        text: `Yeni çalışma konuşması başlatıldı. Aktif konu: **${currentTopic.title}**. Nasıl çalışmak istersin?`,
        suggestedPrompts: [
          "Bu konunun çözümlü alıştırmasını göster",
          "Bu konudan özgün bir sınav sorusu sor",
          "Kritik süre ve sınır değerleri özetle",
          "Karıştırılan noktaları karşılaştır",
        ],
      },
    ]);
  };

  return (
    <div className="max-w-3xl space-y-5 pb-14">
      <header className="space-y-4 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial text-3xl font-semibold">
              Hekim Asistanı
            </h1>
            <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--muted)" }}>
              Derslerden açıklamalar, çözümlü örnekler ve tekrar soruları
            </p>
          </div>
          <button
            type="button"
            onClick={resetChat}
            className="misto-btn-secondary text-xs"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Yeni konuşma</span>
          </button>
        </div>

        {/* Topic Scope Selector (exact Deutscher Kater /tutor pattern) */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1">
            <label htmlFor="tutor-topic-select" className="visually-hidden">
              Konu seçimi
            </label>
            <select
              id="tutor-topic-select"
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="misto-input text-sm"
            >
              {TOPICS.map((t) => {
                const ch = CHAPTER_BY_ID[t.chapterId];
                return (
                  <option key={t.id} value={t.id}>
                    Bölüm {ch?.number} · {t.title}
                  </option>
                );
              })}
            </select>
          </div>
          <Link
            href={`/learn/${selectedTopicId}`}
            className="misto-btn-secondary text-xs shrink-0"
          >
            <span>Dersi aç</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Conversation Thread */}
      <div className="space-y-4" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-5 rounded-xl border ${
              msg.role === "user" ? "ml-6 sm:ml-14" : "mr-2 sm:mr-8"
            }`}
            style={{
              background:
                msg.role === "user" ? "var(--accent-soft)" : "var(--panel)",
              borderColor:
                msg.role === "user" ? "var(--accent-edge)" : "var(--line)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: msg.role === "user" ? "var(--accent-gold)" : "var(--muted)" }}>
              {msg.role === "assistant" && (
                <Sparkles size={12} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
              )}
              <span>{msg.role === "user" ? "Sen" : "MistoİSG Asistanı"}</span>
              {msg.source && (
                <span className="font-normal normal-case tracking-normal">
                  · {msg.source === "gemini-4-live" ? "Gemini 4 Live" : "Ders arşivi"}
                </span>
              )}
            </div>

            <div className="text-sm leading-relaxed whitespace-pre-line">
              {msg.text.split(/(\*\*.*?\*\*)/g).map((chunk, i) =>
                chunk.startsWith("**") && chunk.endsWith("**") ? (
                  <strong key={i} style={{ color: "var(--text)" }}>
                    {chunk.slice(2, -2)}
                  </strong>
                ) : (
                  <React.Fragment key={i}>{chunk}</React.Fragment>
                )
              )}
            </div>

            {msg.relatedTopicIds && msg.relatedTopicIds.length > 0 && (
              <div className="mt-3 pt-2.5 border-t flex flex-wrap gap-2" style={{ borderColor: "var(--line)" }}>
                {msg.relatedTopicIds.map((tid) => {
                  const t = TOPIC_BY_ID[tid];
                  if (!t) return null;
                  return (
                    <Link
                      key={tid}
                      href={`/learn/${tid}`}
                      className="misto-link-gold text-xs"
                    >
                      Ders: {t.title} →
                    </Link>
                  );
                })}
              </div>
            )}

            {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {msg.suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={sending}
                    onClick={() => sendMessage(prompt)}
                    className="px-3 py-1.5 rounded-lg text-xs border cursor-pointer transition-colors hover:border-[var(--accent-edge)]"
                    style={{
                      background: "var(--raised)",
                      borderColor: "var(--line)",
                      color: "var(--text)",
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {sending && <p role="status" className="text-sm" style={{ color: "var(--muted)" }}>Yanıt hazırlanıyor…</p>}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex gap-2.5 pt-2"
      >
        <label htmlFor="tutor-chat-input" className="visually-hidden">
          Hekim Asistanına soru sor
        </label>
        <input
          id="tutor-chat-input"
          type="text"
          value={input}
          maxLength={1200}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Örn: Kurşun sınır değerleri nedir? veya Bu konudan vaka sorusu sor…"
          className="misto-input flex-1 text-sm"
        />
        <button type="submit" disabled={sending || !input.trim()} className="misto-btn-primary text-sm px-5">
          <Send size={15} aria-hidden="true" />
          <span className="hidden sm:inline">Gönder</span>
        </button>
      </form>
    </div>
  );
}

export default function TutorPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm" style={{ color: "var(--muted)" }}>
          Hekim Asistanı hazırlanıyor…
        </div>
      }
    >
      <TutorInner />
    </Suspense>
  );
}
