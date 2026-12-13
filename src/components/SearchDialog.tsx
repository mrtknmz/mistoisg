"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Columns2, HelpCircle, Layers, Search, X } from "lucide-react";
import { CHAPTER_BY_ID, COMPARISONS, FLASHCARDS, LESSON_SEARCH_TEXT, QUESTIONS, TOPICS } from "@/data";

import { SUMMARY_INDEX } from "@/data/summaryIndex";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      setTimeout(() => inputRef.current?.focus(), 10);
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  // Safari fallback for closedby="any" light dismiss (modern-web-guidance: dialog)
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onNativeClose = () => onClose();
    dlg.addEventListener("close", onNativeClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dlg.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dlg.close();
      };
      dlg.addEventListener("pointerdown", onDown);
      dlg.addEventListener("pointerup", onUp);
      return () => {
        dlg.removeEventListener("close", onNativeClose);
        dlg.removeEventListener("pointerdown", onDown);
        dlg.removeEventListener("pointerup", onUp);
      };
    }
    return () => dlg.removeEventListener("close", onNativeClose);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) {
      return {
        summaries: [],
        topics: TOPICS.slice(0, 5),
        cards: FLASHCARDS.slice(0, 4),
        comparisons: COMPARISONS.slice(0, 3),
        questions: [],
      };
    }

    const topics = TOPICS
      .filter((t) => LESSON_SEARCH_TEXT[t.id].includes(q))
      .map((t) => ({
        topic: t,
        titleMatch: t.title.toLocaleLowerCase("tr-TR").includes(q),
        summaryMatch: (t.subtitle + " " + t.summary).toLocaleLowerCase("tr-TR").includes(q),
      }))
      .sort((a, b) => Number(b.titleMatch) - Number(a.titleMatch) || Number(b.summaryMatch) - Number(a.summaryMatch))
      .slice(0, 6)
      .map(({ topic }) => topic);

    const cards = FLASHCARDS.filter((f) =>
      `${f.front} ${f.back} ${f.detail}`.toLocaleLowerCase("tr-TR").includes(q)
    ).slice(0, 5);

    const comparisons = COMPARISONS.filter((c) =>
      `${c.title} ${c.summary} ${c.examTrap}`.toLocaleLowerCase("tr-TR").includes(q)
    ).slice(0, 4);

    const questions = QUESTIONS.filter((item) =>
      `${item.stem} ${item.explanation} ${item.legalOrClinicalRef}`
        .toLocaleLowerCase("tr-TR")
        .includes(q)
    ).slice(0, 4);

    const summaries = SUMMARY_INDEX.filter(unit =>
      (`Özet Çalışma ${unit.title} ${unit.focus}`).toLocaleLowerCase("tr-TR").includes(q)
    ).slice(0, 4);
    return { topics, cards, comparisons, questions, summaries };
  }, [query]);

  const go = (href: string) => {
    dialogRef.current?.close();
    setQuery("");
    router.push(href);
  };

  return (
    <dialog
      ref={dialogRef}
      className="misto-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div
        className="flex items-center gap-3 px-4 py-3 border-b"
        style={{ borderColor: "var(--line)" }}
      >
        <Search size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
        <label htmlFor="misto-global-search" className="visually-hidden">
          Müfredat, sayısal kart, karşılaştırma ve sorularda ara
        </label>
        <h2 id={titleId} className="visually-hidden">
          Genel Arama
        </h2>
        <input
          ref={inputRef}
          id="misto-global-search"
          type="text"
          inputMode="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Konu, kanun, sınır değer, toksin veya hastalık ara… (örn: kurşun, 2026, 85 dB)"
          className="w-full bg-transparent border-0 outline-none text-[0.95rem]"
          style={{ color: "var(--text)" }}
          enterKeyHint="search"
        />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Aramayı kapat"
          className="p-1.5 rounded-lg hover:opacity-80 cursor-pointer"
          style={{ color: "var(--muted)" }}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto p-4 space-y-5" style={{ maxHeight: "66dvh" }}>
        {results.summaries.length > 0 && (
          <section>
            <h3 className="text-xs font-semibold mb-2" style={{ color: "var(--accent-gold)" }}>Özet Çalışma</h3>
            {results.summaries.map(unit => (
              <button key={unit.slug} type="button" className="block w-full text-left py-2 px-3 misto-link-gold" onClick={() => go(`/ozet-calisma/${unit.slug}`)}>
                {unit.title}
              </button>
            ))}
          </section>
        )}
        {results.topics.length > 0 && (
          <section>
            <h3
              className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
              style={{ color: "var(--accent-gold)" }}
            >
              Ders Konuları ({results.topics.length})
            </h3>
            <div className="space-y-1">
              {results.topics.map((t) => {
                const ch = CHAPTER_BY_ID[t.chapterId];
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => go(`/learn/${t.id}`)}
                    className="w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
                    style={{ background: "transparent", color: "var(--text)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "var(--raised)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <BookOpen
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--accent-gold)" }}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{t.title}</div>
                      <div
                        className="text-xs truncate mt-0.5"
                        style={{ color: "var(--muted)" }}
                      >
                        Bölüm {ch?.number} · {t.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {results.cards.length > 0 && (
          <section>
            <h3
              className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
              style={{ color: "var(--accent-gold)" }}
            >
              Sayısal Kartlar ({results.cards.length})
            </h3>
            <div className="space-y-1">
              {results.cards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => go(`/cards?q=${encodeURIComponent(card.front.slice(0, 24))}`)}
                  className="w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
                  style={{ color: "var(--text)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--raised)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <Layers
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--muted)" }}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{card.front}</div>
                    <div
                      className="text-xs mt-0.5 font-mono-tabular"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      {card.back}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {results.comparisons.length > 0 && (
          <section>
            <h3
              className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
              style={{ color: "var(--accent-gold)" }}
            >
              Karşılaştırmalar
            </h3>
            <div className="space-y-1">
              {results.comparisons.map((cmp) => (
                <button
                  key={cmp.id}
                  type="button"
                  onClick={() => go(`/compare?pair=${cmp.slug}`)}
                  className="w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
                  style={{ color: "var(--text)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--raised)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <Columns2
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--muted)" }}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{cmp.title}</div>
                    <div
                      className="text-xs mt-0.5 line-clamp-1"
                      style={{ color: "var(--muted)" }}
                    >
                      {cmp.summary}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {results.questions.length > 0 && (
          <section>
            <h3
              className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
              style={{ color: "var(--accent-gold)" }}
            >
              Soru Bankası Eşleşmeleri
            </h3>
            <div className="space-y-1">
              {results.questions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(`/study?topic=${item.topicId}&count=5`)}
                  className="w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
                  style={{ color: "var(--text)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--raised)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <HelpCircle
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--muted)" }}
                  />
                  <div className="min-w-0">
                    <div className="text-sm line-clamp-2">{item.stem}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                      {item.tag} · {item.legalOrClinicalRef}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {query.trim() &&
          results.summaries.length === 0 &&
          results.topics.length === 0 &&
          results.cards.length === 0 &&
          results.comparisons.length === 0 &&
          results.questions.length === 0 && (
            <p className="text-sm text-center py-8" style={{ color: "var(--muted)" }}>
              “{query}” için eşleşen kayıt bulunamadı. Farklı bir terim dene (örn. asbest, 6331, ÇASMER, kurşun).
            </p>
          )}
      </div>
    </dialog>
  );
}
