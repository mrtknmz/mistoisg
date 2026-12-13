"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { QuestionReference } from "@/components/QuestionReference";
import { useStudy } from "@/components/StudyProvider";
import { CHAPTERS, QUESTION_BY_ID } from "@/data";
import { getActiveWrongQuestionIds } from "@/lib/storage";
import { CONFIDENCE_LABELS } from "@/types/study";

const LETTERS = ["A", "B", "C", "D", "E"] as const;

export default function ErrorsPage() {
  const { state } = useStudy();
  const [chapterFilter, setChapterFilter] = useState("all");
  const [resultFilter, setResultFilter] = useState<"all" | "wrong" | "high-conf-wrong" | "correct">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const activeWrongIds = useMemo(
    () => getActiveWrongQuestionIds(state.attempts),
    [state.attempts]
  );

  const highConfWrongCount = useMemo(
    () =>
      state.attempts.filter(
        (a) =>
          !a.isCorrect && (a.confidence === "certain" || a.confidence === "high")
      ).length,
    [state.attempts]
  );

  const filtered = useMemo(() => {
    return state.attempts.filter((a) => {
      if (chapterFilter !== "all" && a.chapterId !== chapterFilter) return false;
      if (resultFilter === "wrong" && a.isCorrect) return false;
      if (resultFilter === "correct" && !a.isCorrect) return false;
      if (
        resultFilter === "high-conf-wrong" &&
        (a.isCorrect || (a.confidence !== "certain" && a.confidence !== "high"))
      ) {
        return false;
      }
      return true;
    });
  }, [state.attempts, chapterFilter, resultFilter]);

  return (
    <div className="space-y-7 pb-14">
      <header className="space-y-3 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-serif-editorial text-3xl font-semibold">Yanıtlar</h1>
          <Link href="/compare" className="misto-link-gold text-sm">
            Karşılaştırmalar →
          </Link>
        </div>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Tüm alıştırma ve deneme yanıtların, güven kalibrasyonu analizleriyle birlikte kaydedilir.
        </p>
      </header>

      {highConfWrongCount > 0 && (
        <aside
          className="p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3"
          style={{
            background: "var(--warning-soft)",
            borderColor: "var(--warning)",
          }}
        >
          <div className="flex items-start gap-2.5 text-sm">
            <AlertCircle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
              style={{ color: "var(--warning)" }}
            />
            <div>
              <strong style={{ color: "var(--warning)" }}>
                {highConfWrongCount} Yüksek Güvenli Yanılgı
              </strong>
              <p className="text-xs mt-0.5" style={{ color: "var(--text)" }}>
                “Oldukça eminim” veya “Çok eminim” dediğin hâlde yanlış çıkan sorular sınavda en hızlı puan kurtaracağın alandır.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setResultFilter("high-conf-wrong")}
            className="misto-btn-secondary text-xs"
          >
            Sadece bunları göster
          </button>
        </aside>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="errors-ch-filter" className="visually-hidden">
          Bölüme göre filtrele
        </label>
        <select
          id="errors-ch-filter"
          value={chapterFilter}
          onChange={(e) => setChapterFilter(e.target.value)}
          className="misto-input py-2 text-xs w-auto min-w-[200px]"
        >
          <option value="all">Tüm Bölümler</option>
          {CHAPTERS.map((c) => (
            <option key={c.id} value={c.id}>
              Bölüm {c.number} · {c.title}
            </option>
          ))}
        </select>

        <label htmlFor="errors-res-filter" className="visually-hidden">
          Sonuca göre filtrele
        </label>
        <select
          id="errors-res-filter"
          value={resultFilter}
          onChange={(e) =>
            setResultFilter(
              e.target.value as "all" | "wrong" | "high-conf-wrong" | "correct"
            )
          }
          className="misto-input py-2 text-xs w-auto"
        >
          <option value="all">Tüm Sonuçlar ({state.attempts.length})</option>
          <option value="wrong">Sadece Yanlışlar</option>
          <option value="high-conf-wrong">Yüksek Güvenli Hatalar ({highConfWrongCount})</option>
          <option value="correct">Sadece Doğrular</option>
        </select>

        {activeWrongIds.length > 0 && (
          <Link
            href={`/study?mode=errors&count=${Math.min(20, activeWrongIds.length)}`}
            className="misto-btn-primary text-xs py-2 px-4 ml-auto"
          >
            Hataları tekrar çalış ({activeWrongIds.length}) →
          </Link>
        )}
      </div>

      {/* Attempt Log */}
      {filtered.length === 0 ? (
        <div
          className="misto-card p-10 text-center space-y-3"
          style={{ color: "var(--muted)" }}
        >
          <p className="text-sm">Henüz bu filtrede kayıtlı yanıt yok.</p>
          <Link href="/study?mode=mixed&count=5" className="misto-btn-primary text-sm">
            5 soruluk çalışmayla başla →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((att) => {
            const q = QUESTION_BY_ID[att.questionId];
            if (!q) return null;
            const expanded = expandedId === att.id;
            return (
              <article key={att.id} className="misto-card p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {att.isCorrect ? (
                      <span
                        className="inline-flex items-center gap-1 font-semibold"
                        style={{ color: "var(--success)" }}
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Doğru
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 font-semibold"
                        style={{ color: "var(--danger)" }}
                      >
                        <XCircle size={14} aria-hidden="true" />
                        Yanlış ({LETTERS[att.selectedIndex]} → Doğru: {LETTERS[att.correctIndex]})
                      </span>
                    )}
                    <span style={{ color: "var(--muted)" }}>
                      · Güven: {CONFIDENCE_LABELS[att.confidence]}
                    </span>
                  </div>
                  <span className="font-mono-tabular" style={{ color: "var(--subtle)" }}>
                    {new Date(att.timestamp).toLocaleDateString("tr-TR")}
                  </span>
                </div>

                <p className="text-sm font-medium leading-relaxed">{q.stem}</p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : att.id)}
                    className="misto-link-gold text-xs bg-transparent border-0 p-0 cursor-pointer"
                  >
                    {expanded ? "Çözümü gizle" : "Açıklama ve çözümü gör"}
                  </button>
                  <div className="flex items-center gap-3 text-xs">
                    <Link href={`/learn/${q.topicId}`} className="hover:underline" style={{ color: "var(--muted)" }}>
                      Dersi aç
                    </Link>
                    <Link href={`/study?topic=${q.topicId}&count=5`} className="misto-link-gold text-xs">
                      Bu konudan yeni deneme →
                    </Link>
                  </div>
                </div>

                {expanded && (
                  <div
                    className="p-4 rounded-lg text-xs sm:text-sm space-y-1.5"
                    style={{ background: "var(--raised)" }}
                  >
                    <div className="font-semibold" style={{ color: "var(--accent-gold)" }}>
                      Doğru Yanıt: {LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                    </div>
                    <p style={{ color: "var(--text)" }}>{q.explanation}</p>
                    <QuestionReference question={q} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
