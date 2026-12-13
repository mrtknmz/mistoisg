"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCw,
  Search,
  Star,
} from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { FLASHCARDS } from "@/data";
import { Flashcard } from "@/types/study";
import { getTodayISO, isCardDue, updateCardSRS } from "@/lib/storage";

const CATEGORIES: Array<"Tümü" | Flashcard["category"]> = [
  "Tümü",
  "Süreler & Sayılar",
  "Sınır Değerler",
  "Toksikoloji & Biyobelirteç",
  "Pnömokonyoz & Klinik",
  "Mevzuat & 2026",
];

function CardsInner() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();
  const { state, dispatch } = useStudy();
  const [deckMode, setDeckMode] = useState<"all" | "due" | "starred">(
    searchParams.get("filter") === "due" ? "due" : "all"
  );
  const [cat, setCat] = useState<"Tümü" | Flashcard["category"]>("Tümü");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [autoSeconds, setAutoSeconds] = useState(15);

  useEffect(() => {
    const nextFilter = searchParams.get("filter");
    const nextQ = searchParams.get("q") ?? "";
    setDeckMode(
      nextFilter === "due"
        ? "due"
        : nextFilter === "starred"
        ? "starred"
        : "all"
    );
    setQuery(nextQ);
    setCat("Tümü");
    setIndex(0);
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  const today = getTodayISO();

  const filteredCards = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return FLASHCARDS.filter((card) => {
      const srs = state.cardSRS[card.id];
      if (deckMode === "starred" && !srs?.starred) return false;
      if (deckMode === "due" && !isCardDue(srs, today)) return false;
      if (cat !== "Tümü" && card.category !== cat) return false;
      if (!q) return true;
      return `${card.front} ${card.back} ${card.detail}`
        .toLocaleLowerCase("tr-TR")
        .includes(q);
    });
  }, [deckMode, cat, query, state.cardSRS, today]);

  const safeIdx = filteredCards.length > 0 ? index % filteredCards.length : 0;
  const activeCard = filteredCards[safeIdx];
  const nextMediumDays = activeCard
    ? updateCardSRS(state.cardSRS[activeCard.id], 3).intervalDays
    : 1;

  // Auto-advance timer
  useEffect(() => {
    if (!autoPlay || filteredCards.length === 0) return;
    const t = window.setInterval(() => {
      setFlipped((prev) => {
        if (!prev) return true;
        setIndex((i) => (i + 1) % filteredCards.length);
        return false;
      });
    }, (autoSeconds * 1000) / 2);
    return () => window.clearInterval(t);
  }, [autoPlay, autoSeconds, filteredCards.length]);

  const rateCard = (quality: 1 | 3 | 5) => {
    if (!activeCard) return;
    const removesFromDue = deckMode === "due" && quality !== 1;
    dispatch({ type: "REVIEW_CARD", cardId: activeCard.id, quality });
    setFlipped(false);
    if (removesFromDue) {
      const nextLen = Math.max(1, filteredCards.length - 1);
      setIndex((i) => i % nextLen);
    } else {
      setIndex((i) => (i + 1) % Math.max(1, filteredCards.length));
    }
  };

  return (
    <div className="space-y-7 pb-14">
      <header className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial text-3xl font-semibold">
              Sayısal Kartlar & Aralıklı Tekrar (SRS)
            </h1>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
              {FLASHCARDS.length} kritik süre, sınır değer, toksin biyobelirteci ve 2026 güncel mevzuat kartı.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="auto-sec-select" className="visually-hidden">
              Otomatik ilerleme süresi
            </label>
            <select
              id="auto-sec-select"
              value={autoSeconds}
              onChange={(e) => setAutoSeconds(Number(e.target.value))}
              className="misto-input py-1.5 px-2.5 text-xs w-auto"
            >
              <option value={10}>10s</option>
              <option value={15}>15s</option>
              <option value={25}>25s</option>
              <option value={40}>40s</option>
            </select>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="misto-btn-secondary text-xs py-1.5 px-3"
              aria-pressed={autoPlay}
            >
              {autoPlay ? (
                <>
                  <Pause size={14} aria-hidden="true" />
                  <span>Durdur</span>
                </>
              ) : (
                <>
                  <Play size={14} aria-hidden="true" />
                  <span>Otomatik</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Deck mode & category filters */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", `Tüm kartlar (${FLASHCARDS.length})`],
              ["due", "Tekrar zamanı"],
              ["starred", "İşaretlediklerim"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setDeckMode(val);
                setIndex(0);
                setFlipped(false);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{
                background: deckMode === val ? "var(--accent-soft)" : "var(--panel)",
                borderColor: deckMode === val ? "var(--accent-edge)" : "var(--line)",
                color: deckMode === val ? "var(--accent-gold)" : "var(--muted)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                setIndex(0);
                setFlipped(false);
              }}
              className="px-2.5 py-1 rounded-md text-xs border cursor-pointer"
              style={{
                background: cat === c ? "var(--raised-hover)" : "transparent",
                borderColor: cat === c ? "var(--line-strong)" : "var(--line)",
                color: cat === c ? "var(--text)" : "var(--muted)",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search
            size={15}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--muted)" }}
          />
          <label htmlFor="cards-search" className="visually-hidden">
            Kartlarda ara
          </label>
          <input
            id="cards-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            placeholder="Kartlarda ara… (örn: 70, gürültü, kurşun, 40 yıl)"
            className="misto-input pl-9 text-sm"
          />
        </div>
      </header>

      {/* Active Flashcard Stage (Deutscher Kater gold-topped card) */}
      {activeCard ? (
        <section className="max-w-2xl space-y-5">
          <div className="misto-hero-card p-6 sm:p-9 min-h-[290px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3">
              <span
                className="text-xs font-mono-tabular"
                style={{ color: "var(--accent-gold)" }}
              >
                {safeIdx + 1} / {filteredCards.length} · {activeCard.category}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({ type: "TOGGLE_STAR_CARD", cardId: activeCard.id })
                  }
                  aria-label={
                    state.cardSRS[activeCard.id]?.starred
                      ? "İşareti kaldır"
                      : "Kartı işaretle"
                  }
                  className="p-2 rounded-lg border cursor-pointer"
                  style={{
                    borderColor: state.cardSRS[activeCard.id]?.starred
                      ? "var(--accent-gold)"
                      : "var(--line)",
                    color: state.cardSRS[activeCard.id]?.starred
                      ? "var(--accent-gold)"
                      : "var(--muted)",
                  }}
                >
                  <Star
                    size={15}
                    aria-hidden="true"
                    fill={
                      state.cardSRS[activeCard.id]?.starred
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
                <Link
                  href={`/learn/${activeCard.topicId}`}
                  className="misto-link-gold text-xs"
                >
                  Dersi aç →
                </Link>
              </div>
            </div>

            <div className="my-7 space-y-4">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-semibold leading-snug">
                {activeCard.front}
              </h2>

              {flipped ? (
                <div
                  aria-live="polite"
                  className="pt-4 border-t space-y-2.5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div
                    className="text-base sm:text-lg font-semibold leading-snug"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {activeCard.back}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {activeCard.detail}
                  </p>
                </div>
              ) : (
                <p className="text-xs" style={{ color: "var(--subtle)" }}>
                  Yanıtı zihninden geçir, sonra kartı çevir.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex(
                    (i) => (i - 1 + filteredCards.length) % filteredCards.length
                  );
                }}
                className="misto-btn-secondary text-xs"
                aria-label="Önceki kart"
              >
                <ChevronLeft size={15} aria-hidden="true" />
                <span>Önceki</span>
              </button>

              {!flipped ? (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="misto-btn-primary text-sm px-6"
                >
                  <RotateCw size={15} aria-hidden="true" />
                  <span>Yanıtı göster</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => rateCard(1)}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer"
                    style={{
                      background: "var(--danger-soft)",
                      borderColor: "var(--danger)",
                      color: "var(--danger)",
                    }}
                  >
                    Zor (Bugün tekrar)
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCard(3)}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer"
                    style={{
                      background: "var(--accent-soft)",
                      borderColor: "var(--accent-edge)",
                      color: "var(--accent-gold)",
                    }}
                  >
                    Orta (+{nextMediumDays} gün)
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCard(5)}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer"
                    style={{
                      background: "var(--success-soft)",
                      borderColor: "var(--success)",
                      color: "var(--success)",
                    }}
                  >
                    Biliyorum (+8 XP)
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex((i) => (i + 1) % filteredCards.length);
                }}
                className="misto-btn-secondary text-xs"
                aria-label="Sonraki kart"
              >
                <span>Sonraki</span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div
          className="misto-card p-10 text-center text-sm"
          style={{ color: "var(--muted)" }}
        >
          Bu filtrede gösterilecek kart bulunamadı.
        </div>
      )}

      {/* Full Searchable Reference List Below */}
      <section className="pt-4">
        <h2 className="font-serif-editorial text-xl font-semibold mb-3">
          Kart Listesi ({filteredCards.length})
        </h2>
        <div className="border-t divide-y" style={{ borderColor: "var(--line)" }}>
          {filteredCards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setIndex(idx);
                setFlipped(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full text-left py-3 px-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 cursor-pointer hover:bg-[var(--raised)] rounded-lg transition-colors"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="text-sm font-medium">{c.front}</span>
              <span
                className="text-xs font-mono-tabular sm:text-right"
                style={{ color: "var(--accent-gold)" }}
              >
                {c.back}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function CardsPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm" style={{ color: "var(--muted)" }}>
          Kartlar yükleniyor…
        </div>
      }
    >
      <CardsInner />
    </Suspense>
  );
}
