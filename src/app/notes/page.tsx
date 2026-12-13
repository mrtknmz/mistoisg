"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, NotebookPen, Search, Star, Trash2 } from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { FLASHCARDS, TOPIC_BY_ID } from "@/data";

export default function NotesPage() {
  const { state, dispatch } = useStudy();
  const [tab, setTab] = useState<"all" | "bookmarks" | "notes" | "cards">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLocaleLowerCase("tr-TR");

  const bookmarkedTopics = useMemo(
    () =>
      state.bookmarks
        .map((id) => TOPIC_BY_ID[id])
        .filter(Boolean)
        .filter(
          (t) =>
            !q ||
            `${t.title} ${t.subtitle}`.toLocaleLowerCase("tr-TR").includes(q)
        ),
    [state.bookmarks, q]
  );

  const filteredNotes = useMemo(
    () =>
      state.notes.filter((n) => {
        const t = TOPIC_BY_ID[n.topicId];
        if (!q) return true;
        return `${t?.title ?? ""} ${n.content}`.toLocaleLowerCase("tr-TR").includes(q);
      }),
    [state.notes, q]
  );

  const totalStarredCount = useMemo(
    () => FLASHCARDS.filter((c) => state.cardSRS[c.id]?.starred).length,
    [state.cardSRS]
  );

  const starredCards = useMemo(
    () =>
      FLASHCARDS.filter((c) => state.cardSRS[c.id]?.starred).filter(
        (c) =>
          !q ||
          `${c.front} ${c.back} ${c.detail}`.toLocaleLowerCase("tr-TR").includes(q)
      ),
    [state.cardSRS, q]
  );

  return (
    <div className="space-y-7 pb-14">
      <header className="space-y-4">
        <h1 className="font-serif-editorial text-3xl font-semibold">Notlarım</h1>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "Tümü"],
              ["bookmarks", `Yer imleri (${state.bookmarks.length})`],
              ["notes", `Notlar (${state.notes.length})`],
              ["cards", `İşaretli Kartlar (${totalStarredCount})`],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setTab(val)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{
                background: tab === val ? "var(--accent-soft)" : "var(--panel)",
                borderColor: tab === val ? "var(--accent-edge)" : "var(--line)",
                color: tab === val ? "var(--accent-gold)" : "var(--muted)",
              }}
            >
              {label}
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
          <label htmlFor="notes-search" className="visually-hidden">
            Notlarda ve yer imlerinde ara
          </label>
          <input
            id="notes-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Notlarda ara…"
            className="misto-input pl-9 text-sm"
          />
        </div>
      </header>

      {(tab === "all" || tab === "bookmarks") && (
        <section className="space-y-3">
          <h2 className="font-serif-editorial text-xl font-semibold flex items-center gap-2">
            <Bookmark size={17} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
            Yer imleri ({bookmarkedTopics.length})
          </h2>
          {bookmarkedTopics.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Henüz yer imi eklemedin. Herhangi bir dersin üst çubuğundaki “Yer imi” düğmesiyle kaydedebilirsin.
            </p>
          ) : (
            <div className="border-t divide-y" style={{ borderColor: "var(--line)" }}>
              {bookmarkedTopics.map((t) => (
                <div
                  key={t.id}
                  className="py-3.5 flex items-center justify-between gap-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Link href={`/learn/${t.id}`} className="hover:underline">
                    <div className="text-sm font-medium">{t.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                      {t.subtitle}
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "TOGGLE_BOOKMARK", topicId: t.id })}
                    aria-label={`${t.title} yer imini kaldır`}
                    className="p-2 rounded-lg hover:opacity-75 cursor-pointer"
                    style={{ color: "var(--muted)" }}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {(tab === "all" || tab === "notes") && (
        <section className="space-y-3">
          <h2 className="font-serif-editorial text-xl font-semibold flex items-center gap-2">
            <NotebookPen size={17} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
            Kişisel Ders Notları ({filteredNotes.length})
          </h2>
          {filteredNotes.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Henüz ders notu yazmadın. Ders sayfasından “Notlar” düğmesiyle konu bazlı not ekleyebilirsin.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((n) => {
                const t = TOPIC_BY_ID[n.topicId];
                return (
                  <article key={n.id} className="misto-card p-5 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/learn/${n.topicId}`}
                        className="font-serif-editorial text-base font-semibold hover:underline"
                      >
                        {t?.title ?? n.topicId}
                      </Link>
                      <button
                        type="button"
                        onClick={() => dispatch({ type: "DELETE_NOTE", noteId: n.id })}
                        aria-label="Notu sil"
                        className="p-1.5 rounded hover:opacity-75 cursor-pointer"
                        style={{ color: "var(--muted)" }}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm whitespace-pre-line leading-relaxed" style={{ color: "var(--text)" }}>
                      {n.content}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {(tab === "all" || tab === "cards") && (
        <section className="space-y-3">
          <h2 className="font-serif-editorial text-xl font-semibold flex items-center gap-2">
            <Star size={17} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
            İşaretli Sayısal Kartlar ({starredCards.length})
          </h2>
          {starredCards.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Sayısal Kartlar sayfasında yıldızladığın kartlar burada listelenir.
            </p>
          ) : (
            <div className="space-y-2.5">
              {starredCards.map((c) => (
                <div key={c.id} className="misto-card p-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <span className="text-sm font-medium">{c.front}</span>
                  <span className="text-xs font-mono-tabular" style={{ color: "var(--accent-gold)" }}>
                    {c.back}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
