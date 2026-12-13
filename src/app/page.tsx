"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  ClipboardCheck,
  Compass,
  Flame,
  PenLine,
  Sparkles,
} from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import {
  CHAPTER_BY_ID,
  CHAPTERS,
  getNextTopic,
  getTopicsByChapter,
  QUESTIONS,
  TOPIC_BY_ID,
  TOPICS,
} from "@/data";
import {
  computeExamReadiness,
  daysUntilDate,
  formatDateTR,
  getRankForXp,
} from "@/lib/storage";

export default function HomePage() {
  const { state } = useStudy();
  const currentTopic = TOPIC_BY_ID[state.lastTopicId] ?? TOPICS[0];
  const currentChapter = CHAPTER_BY_ID[currentTopic.chapterId] ?? CHAPTERS[0];
  const nextTopic = getNextTopic(currentTopic.id) ?? TOPICS[0];

  const daysLeft = daysUntilDate(state.preferences.examDate);
  const rank = getRankForXp(state.xp);
  const { predictedScore } = computeExamReadiness(state);
  const readPct = Math.round((state.readTopicIds.length / TOPICS.length) * 100);
  const dailyXpPct = Math.min(
    100,
    Math.round((state.todayXp / Math.max(1, state.preferences.dailyXpGoal)) * 100)
  );

  return (
    <div className="space-y-10 pb-10">
      <h1 className="visually-hidden">MistoISG Ana Sayfa</h1>

      {/* Signature Gold-Topped Hero Card ("Kaldığın yer" — exact Deutscher Kater style) */}
      <section className="misto-hero-card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <span
            className="text-sm font-medium"
            style={{ color: "var(--accent-gold)" }}
          >
            Kaldığın yer
          </span>
          <span
            className="text-sm font-mono-tabular"
            style={{ color: "var(--muted)" }}
          >
            Bölüm {currentChapter.number}
          </span>
        </div>

        <h2 className="font-serif-editorial text-2xl sm:text-[2rem] font-semibold leading-tight">
          {currentTopic.title}
        </h2>
        <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--muted)" }}>
          {currentTopic.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={`/learn/${currentTopic.id}`} className="misto-btn-primary">
            <span>Dersi aç</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/ozet-calisma" className="misto-btn-secondary">Özet Çalışma</Link>
          <Link
            href={`/curriculum#${currentChapter.id}`}
            className="misto-link-gold"
          >
            {currentChapter.title}
          </Link>
        </div>

        <div
          className="mt-7 pt-5 border-t flex items-center justify-between gap-4"
          style={{ borderColor: "var(--line)" }}
        >
          <Link
            href={`/learn/${nextTopic.id}`}
            className="flex-1 flex items-center justify-between gap-4 group text-left"
          >
            <div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>
                Sıradaki ders
              </div>
              <div
                className="text-sm sm:text-[0.95rem] font-medium mt-0.5 group-hover:underline"
                style={{ color: "var(--text)" }}
              >
                {nextTopic.title}
              </div>
            </div>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              style={{ color: "var(--muted)" }}
            />
          </Link>
        </div>
      </section>

      {/* Gazi Üniversitesi 13 Aralık 2026 Exam Countdown + Streak / XP Strip */}
      <section
        aria-label="Sınav geri sayımı ve günlük özet"
        className="grid grid-cols-1 lg:grid-cols-3 gap-3.5"
      >
        <div className="misto-card p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <span className="truncate">GAZİÖDM İSG-2</span>
            <span className="font-mono-tabular whitespace-nowrap">
              {formatDateTR(state.preferences.examDate)}
            </span>
          </div>
          <div
            className="font-serif-editorial text-2xl font-semibold font-mono-tabular whitespace-nowrap"
            style={{ color: "var(--accent-gold)" }}
          >
            {daysLeft > 0 ? `${daysLeft} gün` : daysLeft === 0 ? "Bugün" : "Tamamlandı"}
          </div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            50 soru · 75 dk · 70 baraj
          </div>
        </div>

        <div className="misto-card p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <span className="inline-flex items-center gap-1 truncate">
              <Flame size={13} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
              Günlük Seri
            </span>
            <span className="font-mono-tabular truncate">{rank.title}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif-editorial text-2xl font-semibold font-mono-tabular whitespace-nowrap">
              {state.streakDays} gün
            </span>
            <span className="text-xs font-mono-tabular whitespace-nowrap" style={{ color: "var(--accent-gold)" }}>
              {state.todayXp} / {state.preferences.dailyXpGoal} XP
            </span>
          </div>
          <div
            className="h-1.5 w-full rounded-full overflow-hidden"
            style={{ background: "var(--raised)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${dailyXpPct}%`,
                background: "var(--accent-gold)",
              }}
            />
          </div>
        </div>

        <div className="misto-card p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <span className="inline-flex items-center gap-1 truncate">
              <Sparkles size={13} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
              Tahmini Puan
            </span>
            <span className="font-mono-tabular whitespace-nowrap">Baraj: 70</span>
          </div>
          <div
            className="font-serif-editorial text-2xl font-semibold font-mono-tabular whitespace-nowrap"
            style={{
              color: predictedScore >= 70 ? "var(--success)" : "var(--text)",
            }}
          >
            {predictedScore} / 100
          </div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            {state.attempts.length} yanıt · {QUESTIONS.length} soru hazır
          </div>
        </div>
      </section>

      {/* Çalışma alanı (exact Deutscher Kater row list) */}
      <section>
        <h2 className="font-serif-editorial text-2xl font-semibold mb-2">
          Çalışma alanı
        </h2>
        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          <Link href="/today" className="misto-row-link">
            <div className="flex items-center gap-3.5">
              <Calendar size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              <div>
                <div className="text-[0.95rem] font-medium">Bugün</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  Günün çalışma planı ve bekleyen tekrarlar
                </div>
              </div>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>

          <Link href="/path" className="misto-row-link">
            <div className="flex items-center gap-3.5">
              <Compass size={18} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
              <div>
                <div className="text-[0.95rem] font-medium">Öğrenme Yolu</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  Adım adım 12 ünite · Seri, XP ve bölüm ustalık halkaları
                </div>
              </div>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>

          <Link href="/practice" className="misto-row-link">
            <div className="flex items-center gap-3.5">
              <PenLine size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              <div>
                <div className="text-[0.95rem] font-medium">Alıştırmalar</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  Bölüm, konu, klinik vaka ve 2026 mevzuata göre
                </div>
              </div>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>

          <Link href="/exam" className="misto-row-link">
            <div className="flex items-center gap-3.5">
              <ClipboardCheck size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              <div>
                <div className="text-[0.95rem] font-medium">Deneme Sınavı (50 Soru · 75 Dk)</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  GAZİÖDM 5 seçenekli gerçek süreli simülasyonlar ({state.mockResults.length} tamamlandı)
                </div>
              </div>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>

          <Link href="/progress" className="misto-row-link">
            <div className="flex items-center gap-3.5 flex-1">
              <BarChart3 size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              <div className="flex-1 max-w-md">
                <div className="text-[0.95rem] font-medium">İlerleme</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  {state.readTopicIds.length} / {TOPICS.length} konu okundu (%{readPct})
                </div>
                <div
                  className="mt-2 h-1 w-full rounded-full overflow-hidden"
                  style={{ background: "var(--raised)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${readPct}%`,
                      background: "var(--success)",
                    }}
                  />
                </div>
              </div>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>
        </div>
      </section>

      {/* Bölümler Preview Grid */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="font-serif-editorial text-2xl font-semibold">Bölümler</h2>
          <Link href="/curriculum" className="misto-link-gold">
            Tüm bölümler →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CHAPTERS.slice(0, 6).map((ch) => {
            const chTopics = getTopicsByChapter(ch.id);
            const readCount = chTopics.filter((t) =>
              state.readTopicIds.includes(t.id)
            ).length;
            return (
              <Link
                key={ch.id}
                href={`/learn/${chTopics[0].id}`}
                className="misto-card p-5 transition-colors block hover:border-[var(--accent-edge)]"
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span
                    className="font-serif-editorial text-lg font-semibold"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {ch.number}
                  </span>
                  <span
                    className="font-mono-tabular"
                    style={{ color: "var(--muted)" }}
                  >
                    {readCount} / {chTopics.length} konu · {ch.examWeightLabel}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base font-semibold leading-snug">
                  {ch.title}
                </h3>
                <p
                  className="text-xs mt-1.5 line-clamp-2 leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {ch.subtitle}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
