"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { FLASHCARDS, TOPIC_BY_ID, TOPICS } from "@/data";
import { getActiveWrongQuestionIds, getDueFlashcardsCount } from "@/lib/storage";

export default function TodayPage() {
  const { state } = useStudy();
  const dueCards = getDueFlashcardsCount(state.cardSRS);
  const wrongQuestionIds = getActiveWrongQuestionIds(state.attempts);
  const useShorterSession =
    state.preferences.suggestShorterForNew && state.readTopicIds.length < 15;
  const recommendedCount = useShorterSession ? 5 : 10;

  // Next unread topic
  const nextUnread =
    TOPICS.find((t) => !state.readTopicIds.includes(t.id)) ??
    TOPIC_BY_ID[state.lastTopicId] ??
    TOPICS[0];

  const recommendations = [
    {
      title: "2025–2026 Güncel Mevzuat: ÇASMER ve 2 Nisan 2026 Eğitim Yönetmeliği",
      meta: "Okuma · 6 dk · Çok Yüksek Sınav Önceliği",
      href: "/learn/M01-T05",
    },
    {
      title: "Kurşun, Cıva, Kadmiyum ve Manganez Klinik Vaka Alıştırması",
      meta: `Alıştırma · ${recommendedCount} dk · ${recommendedCount} soru`,
      href: `/study?chapter=ch-06&count=${recommendedCount}`,
    },
    {
      title: "Sınavda En Çok Karıştırılan Süreler (1-3-5 / 2-4-6 / 1-2-3)",
      meta: "Karşılaştırma · 4 dk",
      href: "/compare?pair=sureler-135-246-123",
    },
    {
      title: "Pnömokonyozlar ve ILO Radyografi Okuması",
      meta: "Okuma · 6 dk",
      href: "/learn/M05-T18",
    },
  ];

  return (
    <div className="space-y-9 pb-10">
      <h1 className="visually-hidden">Bugün — Günlük Çalışma Planı</h1>

      {/* Primary Action Strip */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-5">
          <Link href={`/study?mode=mixed&count=${recommendedCount}`} className="misto-btn-primary">
            <span>Çalışmaya başla ({recommendedCount} soru)</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/cards" className="misto-link-gold">
            Sayısal kart tekrarları ({dueCards > 0 ? `${dueCards} bekliyor` : `${FLASHCARDS.length} kart`})
          </Link>
          <Link href="/exam" className="misto-link-gold">
            50 soruluk deneme
          </Link>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs sm:text-sm"
          style={{ color: "var(--muted)" }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Günlük hedef:{" "}
              <strong style={{ color: "var(--text)" }}>
                {state.preferences.dailyMinutes} dk
              </strong>{" "}
              (Bugün {state.todayMinutes} dk)
            </span>
            <span>
              Çalışma saati:{" "}
              <strong style={{ color: "var(--text)" }}>
                {state.preferences.preferredTime || "Belirlenmedi"}
              </strong>
            </span>
            <span>
              XP:{" "}
              <strong style={{ color: "var(--accent-gold)" }}>
                {state.todayXp} / {state.preferences.dailyXpGoal}
              </strong>
            </span>
          </div>
          <Link href="/settings" className="misto-link-gold text-xs">
            Çalışma ayarları
          </Link>
        </div>
      </section>

      {/* Tekrarlar Queue */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="font-serif-editorial text-2xl font-semibold">Tekrarlar</h2>
          <Link href="/study?mode=errors&count=10" className="misto-link-gold">
            Tüm tekrarlar →
          </Link>
        </div>

        {wrongQuestionIds.length === 0 && dueCards === 0 ? (
          <div
            className="py-8 text-center text-sm border-y"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            Şu anda bekleyen hata veya kart tekrarı yok. Yeni bir çalışma oturumuyla başlayabilirsin.
          </div>
        ) : (
          <div className="border-t" style={{ borderColor: "var(--line)" }}>
            {wrongQuestionIds.length > 0 && (
              <Link href="/study?mode=errors&count=10" className="misto-row-link">
                <div>
                  <div className="text-[0.95rem] font-medium">
                    Önceki hatalı sorularını temizle
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    {wrongQuestionIds.length} soru tekrar bekliyor · Akıllı hata tekrarı
                  </div>
                </div>
                <ArrowRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
              </Link>
            )}
            {dueCards > 0 && (
              <Link href="/cards?filter=due" className="misto-row-link">
                <div>
                  <div className="text-[0.95rem] font-medium">
                    Zamanı gelen sayısal tekrar kartları (SRS)
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    {dueCards} kart bugün gözden geçirilmeli
                  </div>
                </div>
                <ArrowRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Sıradaki konu */}
      <section>
        <h2 className="font-serif-editorial text-2xl font-semibold mb-2">
          Sıradaki konu
        </h2>
        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          <Link href={`/learn/${nextUnread.id}`} className="misto-row-link">
            <div>
              <div className="text-[0.95rem] font-medium">{nextUnread.title}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                {nextUnread.subtitle} · Okuma {nextUnread.readingMinutes} dk
              </div>
            </div>
            <ArrowRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </Link>
        </div>
      </section>

      {/* Çalışma önerileri */}
      <section>
        <h2 className="font-serif-editorial text-2xl font-semibold mb-2">
          Çalışma önerileri
        </h2>
        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          {recommendations.map((rec) => (
            <Link key={rec.href} href={rec.href} className="misto-row-link">
              <div>
                <div className="text-[0.95rem] font-medium">{rec.title}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  {rec.meta}
                </div>
              </div>
              <ArrowRight size={17} aria-hidden="true" style={{ color: "var(--muted)" }} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
