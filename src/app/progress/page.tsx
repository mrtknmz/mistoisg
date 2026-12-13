"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { CHAPTERS, getTopicsByChapter, QUESTIONS, TOPICS } from "@/data";
import { EXAM_CATEGORY_META, ExamCategory } from "@/types/study";
import { computeExamReadiness } from "@/lib/storage";

export default function ProgressPage() {
  const { state } = useStudy();
  const [query, setQuery] = useState("");

  const { predictedScore, categoryStats, highConfidenceErrors } = useMemo(
    () => computeExamReadiness(state),
    [state]
  );

  const uniqueAnswered = new Set(state.attempts.map((a) => a.questionId)).size;
  const readPct = Math.round((state.readTopicIds.length / TOPICS.length) * 100);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) return CHAPTERS;
    return CHAPTERS.filter((c) =>
      `${c.number} ${c.title} ${c.subtitle}`.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-9 pb-14">
      <h1 className="visually-hidden">İlerleme ve Sınav Hazırlık Analizi</h1>

      {/* Top Editorial Counters (exact Deutscher Kater /progress layout) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b" style={{ borderColor: "var(--line)" }}>
        <div className="space-y-2">
          <div className="font-serif-editorial text-lg">Okunan konular</div>
          <div className="font-serif-editorial text-4xl font-semibold font-mono-tabular">
            {state.readTopicIds.length} / {TOPICS.length}
          </div>
          <div
            className="h-1.5 w-full rounded-full overflow-hidden"
            style={{ background: "var(--raised)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${readPct}%`, background: "var(--success)" }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-serif-editorial text-lg">Çözülen benzersiz soru</div>
          <div className="font-serif-editorial text-4xl font-semibold font-mono-tabular">
            {uniqueAnswered} / {QUESTIONS.length}
          </div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            Yüksek güvenli hata: {highConfidenceErrors.length}
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-serif-editorial text-lg">Tahmini GAZİÖDM Puanı</div>
          <div
            className="font-serif-editorial text-4xl font-semibold font-mono-tabular"
            style={{
              color: predictedScore >= 70 ? "var(--success)" : "var(--accent-gold)",
            }}
          >
            {predictedScore} / 100
          </div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            Geçme barajı: 70 puan (35 doğru)
          </div>
        </div>
      </section>

      {/* Official GAZİÖDM 5-Category Readiness Matrix */}
      <section className="misto-hero-card p-5 sm:p-6 space-y-4">
        <h2 className="font-serif-editorial text-xl font-semibold">
          Yaklaşık Sınav Ağırlıklarına Göre Hazırlık
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {(Object.keys(EXAM_CATEGORY_META) as ExamCategory[]).map((cat) => {
            const meta = EXAM_CATEGORY_META[cat];
            const st = categoryStats[cat];
            return (
              <div
                key={cat}
                className="p-3.5 rounded-xl border space-y-1.5"
                style={{ background: "var(--raised)", borderColor: "var(--line)" }}
              >
                <div className="text-xs font-semibold" style={{ color: "var(--accent-gold)" }}>
                  %{meta.weightPct} · {meta.questionTarget}
                </div>
                <div className="text-sm font-medium">{meta.shortLabel}</div>
                <div className="text-lg font-mono-tabular font-semibold">
                  {st.accuracyPct !== null ? `%${st.accuracyPct}` : "—"}
                </div>
                <div className="text-[11px]" style={{ color: "var(--muted)" }}>
                  {st.correct}/{st.attempted} doğru
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search Bar */}
      <div className="relative">
        <Search
          size={16}
          aria-hidden="true"
          className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: "var(--muted)" }}
        />
        <label htmlFor="progress-search" className="visually-hidden">
          İlerlemede ara
        </label>
        <input
          id="progress-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="İlerlemede ara…"
          className="misto-input pl-10"
        />
      </div>

      {/* Chapter-by-Chapter List (exact Deutscher Kater /progress table) */}
      <section>
        <h2 className="font-serif-editorial text-2xl font-semibold mb-3">
          Bölümler
        </h2>
        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          {filteredChapters.map((ch) => {
            const chTopics = getTopicsByChapter(ch.id);
            const readCount = chTopics.filter((t) =>
              state.readTopicIds.includes(t.id)
            ).length;
            return (
              <Link
                key={ch.id}
                href={`/curriculum#${ch.id}`}
                className="misto-row-link"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span
                    className="font-mono-tabular text-xs shrink-0"
                    style={{ color: "var(--subtle)" }}
                  >
                    {ch.number}
                  </span>
                  <span className="text-[0.95rem] font-medium truncate">
                    {ch.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-mono-tabular text-xs">
                  <span
                    style={{
                      color:
                        readCount === chTopics.length
                          ? "var(--success)"
                          : "var(--muted)",
                    }}
                  >
                    {readCount} / {chTopics.length}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" style={{ color: "var(--muted)" }} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
