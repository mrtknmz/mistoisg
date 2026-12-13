"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Sparkles, Stethoscope, Target } from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import {
  CHAPTERS,
  getQuestionsByChapter,
  getQuestionsByTopic,
  getTopicsByChapter,
  QUESTIONS,
} from "@/data";
import { getActiveWrongQuestionIds } from "@/lib/storage";

export default function PracticeHubPage() {
  const { state } = useStudy();
  const [selectedChapterId, setSelectedChapterId] = useState<string>("all");

  const activeWrongIds = getActiveWrongQuestionIds(state.attempts);
  const clinicalCount = QUESTIONS.filter((q) => q.tag === "Klinik Vaka").length;
  const update2026Count = QUESTIONS.filter(
    (q) => q.tag === "2025-2026 Mevzuat Güncel"
  ).length;
  const calcCount = QUESTIONS.filter((q) => q.tag === "Sayısal Hesaplama").length;

  const visibleChapters =
    selectedChapterId === "all"
      ? CHAPTERS
      : CHAPTERS.filter((c) => c.id === selectedChapterId);

  return (
    <div className="space-y-9 pb-14">
      <header className="space-y-2">
        <h1 className="font-serif-editorial text-3xl font-semibold">Alıştırmalar</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {QUESTIONS.length} özgün, beş seçenekli soru. Her yanıtın ardından gerekçeyi ve ilgili mevzuat ya da klinik kaynağı görebilirsin.
        </p>
      </header>

      {/* Quick Targeted Practice Decks */}
      <section aria-label="Hızlı çalışma modları" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Link
          href="/study?mode=mixed&count=10"
          className="misto-hero-card p-4 transition-colors hover:border-[var(--accent-edge)] block"
        >
          <Target size={18} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
          <div className="font-serif-editorial text-base font-semibold mt-2.5">
            Karma Sınav Çalışması
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            Tüm 12 bölümden dengeli 10 soru
          </div>
        </Link>

        <Link
          href="/study?mode=clinical&count=10"
          className="misto-card p-4 transition-colors hover:border-[var(--accent-edge)] block"
        >
          <Stethoscope size={18} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
          <div className="font-serif-editorial text-base font-semibold mt-2.5">
            Klinik Vakalar
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            {clinicalCount} vaka · Toksikoloji, pnömokonyoz, zoonoz
          </div>
        </Link>

        <Link
          href="/study?mode=update2026&count=10"
          className="misto-card p-4 transition-colors hover:border-[var(--accent-edge)] block"
        >
          <Sparkles size={18} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
          <div className="font-serif-editorial text-base font-semibold mt-2.5">
            2025–2026 Güncel Mevzuat
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            {update2026Count} güncel mevzuat sorusu · 1 Eylül 2026 kesim
          </div>
        </Link>

        <Link
          href="/study?mode=calc&count=10"
          className="misto-card p-4 transition-colors hover:border-[var(--accent-edge)] block"
        >
          <Calculator size={18} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
          <div className="font-serif-editorial text-base font-semibold mt-2.5">
            Sayısal Hesaplamalar
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            {calcCount} soru · Hekim dk, silika, kaza hızı, tarama
          </div>
        </Link>
      </section>

      {/* Chapter Filter Dropdown */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full min-w-0 items-center gap-2.5 sm:w-auto">
          <label htmlFor="practice-chapter-filter" className="shrink-0 text-xs font-medium" style={{ color: "var(--muted)" }}>
            Bölüm filtresi:
          </label>
          <select
            id="practice-chapter-filter"
            value={selectedChapterId}
            onChange={(e) => setSelectedChapterId(e.target.value)}
            className="misto-input min-w-0 flex-1 truncate py-2 text-xs sm:w-auto sm:min-w-[220px] sm:flex-initial"
          >
            <option value="all">Tüm Bölümler (12)</option>
            {CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                Bölüm {c.number} · {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {activeWrongIds.length > 0 && (
            <Link
              href={`/study?mode=errors&count=${Math.min(20, activeWrongIds.length)}`}
              className="misto-btn-secondary text-xs py-1.5 px-3"
              style={{ borderColor: "var(--danger)", color: "var(--danger)" }}
            >
              Hataları temizle ({activeWrongIds.length}) →
            </Link>
          )}
          <Link href="/errors" className="misto-link-gold text-xs">
            Yanıt geçmişi ve yüksek güvenli hatalar →
          </Link>
        </div>
      </div>

      {/* Chapter → Topic → Goal Practice Index */}
      <div className="space-y-8">
        {visibleChapters.map((ch) => {
          const chQs = getQuestionsByChapter(ch.id);
          const chTopics = getTopicsByChapter(ch.id);
          return (
            <section key={ch.id} className="misto-card p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
                <div>
                  <span
                    className="text-xs font-mono-tabular font-semibold"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    BÖLÜM {ch.number} · {chQs.length} SORU
                  </span>
                  <h2 className="font-serif-editorial text-xl font-semibold mt-0.5">
                    {ch.title}
                  </h2>
                </div>
                <Link
                  href={`/study?chapter=${ch.id}&count=${Math.min(10, chQs.length)}`}
                  className="misto-btn-secondary text-xs shrink-0 self-start sm:self-center"
                >
                  <span>Bölümü çalış</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="divide-y" style={{ borderColor: "var(--line)" }}>
                {chTopics.map((topic) => {
                  const tQs = getQuestionsByTopic(topic.id);
                  const solvedCorrect = new Set(
                    state.attempts
                      .filter((a) => a.topicId === topic.id && a.isCorrect)
                      .map((a) => a.questionId)
                  ).size;

                  return (
                    <div
                      key={topic.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{topic.title}</div>
                        <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                          {topic.goals.map((g) => g.title).join(" · ")}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className="text-xs font-mono-tabular"
                          style={{ color: "var(--muted)" }}
                        >
                          {solvedCorrect}/{tQs.length} doğru
                        </span>
                        <Link
                          href={`/study?topic=${topic.id}&count=${Math.max(5, tQs.length)}`}
                          className="misto-link-gold text-xs"
                        >
                          Çalış →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
