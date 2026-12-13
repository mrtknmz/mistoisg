"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Check,
  Flame,
  PenLine,
  Trophy,
  Zap,
} from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { CHAPTERS, getQuestionsByChapter, getTopicsByChapter } from "@/data";
import { getRankForXp } from "@/lib/storage";

export default function LearningPathPage() {
  const { state } = useStudy();
  const rank = getRankForXp(state.xp);
  const rankSpan = Math.max(1, rank.nextXp - rank.minXp);
  const rankPct = Math.min(
    100,
    Math.round(((state.xp - rank.minXp) / rankSpan) * 100)
  );

  return (
    <div className="space-y-8 pb-14">
      {/* Duolingo-inspired Mastery & XP Header rendered in MistoISG brass-on-obsidian style */}
      <section className="misto-hero-card p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div
              className="text-xs uppercase tracking-wider font-semibold"
              style={{ color: "var(--accent-gold)" }}
            >
              Adım Adım Ustalık Yolu · 12 Ünite
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold mt-1">
              Öğrenme Yolu
            </h1>
            <p className="text-sm mt-1.5" style={{ color: "var(--muted)" }}>
              Her ünitede önce temel dersleri oku, sonra 5 soruluk hızlı sınamayı geçerek bölüm ustalığını tamamla. Tüm üniteler özgürce erişime açıktır.
            </p>
          </div>

          <div
            className="misto-card p-4 min-w-[230px] space-y-2"
            style={{ background: "var(--raised)" }}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: "var(--accent-gold)" }}>
                <Trophy size={14} aria-hidden="true" />
                Seviye {rank.level} · {rank.title}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tabular" style={{ color: "var(--text)" }}>
                <Flame size={13} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
                {state.streakDays}g
              </span>
            </div>
            <div className="flex items-baseline justify-between text-xs font-mono-tabular">
              <span style={{ color: "var(--text)" }}>{state.xp} XP</span>
              <span style={{ color: "var(--muted)" }}>Sonraki: {rank.nextXp} XP</span>
            </div>
            <div
              className="h-1.5 w-full rounded-full overflow-hidden"
              style={{ background: "var(--bg)" }}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${rankPct}%`, background: "var(--accent-gold)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Winding Stepping-Stone Units */}
      <div className="space-y-10">
        {CHAPTERS.map((chapter) => {
          const chTopics = getTopicsByChapter(chapter.id);
          const chQuestions = getQuestionsByChapter(chapter.id);
          const readCount = chTopics.filter((t) =>
            state.readTopicIds.includes(t.id)
          ).length;
          const correctQIds = new Set(
            state.attempts
              .filter((a) => a.chapterId === chapter.id && a.isCorrect)
              .map((a) => a.questionId)
          );
          const unitDone =
            readCount === chTopics.length &&
            correctQIds.size >= Math.min(3, chQuestions.length);

          return (
            <section
              key={chapter.id}
              className="misto-card p-5 sm:p-6"
              style={{
                borderTop: unitDone ? "2px solid var(--success)" : undefined,
              }}
            >
              {/* Unit Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b" style={{ borderColor: "var(--line)" }}>
                <div>
                  <div className="flex items-center gap-2.5 text-xs">
                    <span
                      className="font-mono-tabular font-semibold px-2 py-0.5 rounded"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent-gold)",
                      }}
                    >
                      ÜNİTE {chapter.number}
                    </span>
                    <span style={{ color: "var(--muted)" }}>
                      {chapter.examWeightLabel}
                    </span>
                  </div>
                  <h2 className="font-serif-editorial text-xl font-semibold mt-1.5">
                    {chapter.title}
                  </h2>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono-tabular shrink-0">
                  <span style={{ color: "var(--muted)" }}>
                    {readCount}/{chTopics.length} ders · {correctQIds.size}/{chQuestions.length} doğru
                  </span>
                  {unitDone && (
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold"
                      style={{
                        background: "var(--success-soft)",
                        color: "var(--success)",
                      }}
                    >
                      <Award size={13} aria-hidden="true" />
                      Ustalaşıldı
                    </span>
                  )}
                </div>
              </div>

              {/* Stepping Stone Nodes */}
              <ol className="mt-6 relative space-y-3">
                {chTopics.map((topic, idx) => {
                  const isRead = state.readTopicIds.includes(topic.id);
                  // Gentle S-curve horizontal offset on larger screens (Duolingo rhythm)
                  const offsetClass =
                    idx % 4 === 1
                      ? "sm:ml-8"
                      : idx % 4 === 2
                      ? "sm:ml-14"
                      : idx % 4 === 3
                      ? "sm:ml-6"
                      : "";

                  return (
                    <li key={topic.id} className={offsetClass}>
                      <Link
                        href={`/learn/${topic.id}`}
                        className="flex items-center gap-4 p-3.5 rounded-xl border transition-all hover:border-[var(--accent-edge)] max-w-2xl"
                        style={{
                          background: isRead ? "var(--raised)" : "var(--bg)",
                          borderColor: isRead ? "var(--success)" : "var(--line)",
                        }}
                      >
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 font-mono-tabular text-xs font-bold"
                          style={{
                            background: isRead
                              ? "var(--success-soft)"
                              : "var(--accent-soft)",
                            borderColor: isRead
                              ? "var(--success)"
                              : "var(--accent-gold)",
                            color: isRead
                              ? "var(--success)"
                              : "var(--accent-gold)",
                          }}
                        >
                          {isRead ? (
                            <Check size={18} aria-hidden="true" />
                          ) : (
                            <BookOpen size={17} aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold truncate">
                            {topic.title}
                          </div>
                          <div
                            className="text-xs truncate mt-0.5"
                            style={{ color: "var(--muted)" }}
                          >
                            {topic.readingMinutes} dk okuma · +20 XP · {topic.examYield} getiri
                          </div>
                        </div>
                        <span
                          className="text-xs font-medium shrink-0"
                          style={{
                            color: isRead ? "var(--success)" : "var(--accent-gold)",
                          }}
                        >
                          {isRead ? "Okundu" : "Başla →"}
                        </span>
                      </Link>
                    </li>
                  );
                })}

                {/* Unit Sprint / Boss Quiz Checkpoint Node */}
                <li className="sm:ml-10 pt-1">
                  <Link
                    href={`/study?chapter=${chapter.id}&count=5`}
                    className="flex items-center gap-4 p-4 rounded-xl border transition-all max-w-2xl"
                    style={{
                      background: "var(--accent-soft)",
                      borderColor: "var(--accent-edge)",
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background:
                          "linear-gradient(180deg, var(--accent-bright) 0%, var(--accent) 100%)",
                        color: "var(--on-accent)",
                      }}
                    >
                      {correctQIds.size >= Math.min(3, chQuestions.length) ? (
                        <Zap size={20} aria-hidden="true" />
                      ) : (
                        <PenLine size={19} aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className="text-sm font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        Ünite {chapter.number} Sınaması · 5 Soruluk Hızlı Kontrol
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                        +75 XP potansiyeli · Bu ünitede {chQuestions.length} özgün sınav sorusu var
                      </div>
                    </div>
                    <span
                      className="text-xs font-semibold shrink-0"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      Sınan →
                    </span>
                  </Link>
                </li>
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
