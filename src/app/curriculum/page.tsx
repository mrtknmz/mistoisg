"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, Volume2 } from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { CHAPTERS, getTopicsByChapter, TOPIC_BY_ID, TOPICS } from "@/data";
import { EXAM_REFERENCES, TRAINING_PROGRAM_TOPICS } from "@/data/studyCoverage";
import { EXAM_CATEGORY_META, ExamCategory, MASTERY_LABELS } from "@/types/study";

export default function CurriculumPage() {
  const { state } = useStudy();
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState<"all" | ExamCategory>("all");

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return CHAPTERS.map((ch) => {
      const topics = getTopicsByChapter(ch.id).filter((t) => {
        if (catFilter !== "all" && t.category !== catFilter && ch.category !== catFilter) {
          return false;
        }
        if (!q) return true;
        return `${ch.title} ${t.title} ${t.subtitle} ${t.summary} ${t.keyPoints.join(" ")}`
          .toLocaleLowerCase("tr-TR")
          .includes(q);
      });
      return { chapter: ch, topics };
    }).filter((entry) => entry.topics.length > 0);
  }, [query, catFilter]);

  return (
    <div className="space-y-8 pb-12">
      <header className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-mono-tabular" style={{ color: "var(--muted)" }}>
            {CHAPTERS.length} bölüm · {TOPICS.length} konu · {state.readTopicIds.length} okundu
          </p>
          <Link href="/compare" className="misto-link-gold text-sm">
            Karşılaştırma tabloları →
          </Link>
        </div>

        <h1 className="visually-hidden">İşyeri Hekimliği Müfredatı ve Dersler</h1>

        {/* Search Input matching Deutscher Kater /curriculum */}
        <div className="relative">
          <Search
            size={16}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--muted)" }}
          />
          <label htmlFor="curriculum-search" className="visually-hidden">
            Derste ara
          </label>
          <input
            id="curriculum-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Derste ara… (örn: silikozis, 7538, ÇASMER, gürültü, kurşun)"
            className="misto-input pl-10"
          />
        </div>

        {/* GAZİÖDM Exam Category Filter Chips */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sınav kategorisine göre filtrele">
          <button
            type="button"
            onClick={() => setCatFilter("all")}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors"
            style={{
              background: catFilter === "all" ? "var(--accent-soft)" : "var(--panel)",
              borderColor: catFilter === "all" ? "var(--accent-edge)" : "var(--line)",
              color: catFilter === "all" ? "var(--accent-gold)" : "var(--muted)",
            }}
          >
            Tümü ({TOPICS.length})
          </button>
          {(Object.keys(EXAM_CATEGORY_META) as ExamCategory[]).map((cat) => {
            const meta = EXAM_CATEGORY_META[cat];
            const active = catFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors"
                style={{
                  background: active ? "var(--accent-soft)" : "var(--panel)",
                  borderColor: active ? "var(--accent-edge)" : "var(--line)",
                  color: active ? "var(--accent-gold)" : "var(--muted)",
                }}
              >
                {meta.shortLabel} (%{meta.weightPct})
              </button>
            );
          })}
        </div>
      </header>

      <details className="rounded-xl border p-4" style={{ borderColor: "var(--line)" }}>
        <summary className="cursor-pointer font-medium">Sınav kapsamı ve ders eşleştirmesi</summary>
        <div className="mt-4 space-y-4 text-sm">
          <p>
            GAZİÖDM İSG-2 sınavı 13 Aralık 2026 Pazar günü saat 14.15’te başlar.
            Bina girişleri saat 14.00’te kapanır ve yazılı sınav süresi 75 dakikadır.
            Sınav giriş belgeleri Aday İşlemleri Sistemi’nde erişime açıldı.
            {" "}<a className="misto-link-gold" href={EXAM_REFERENCES.schedule}>GAZİÖDM takvimi</a>{" · "}<a className="misto-link-gold" href={EXAM_REFERENCES.admission}>Sınav giriş belgesi duyurusu</a>
          </p>
          <p>
            Mevzuat sorularında 1 Eylül 2026’da yürürlükte olan hükümler esas alınır. Bu tarihten sonraki değişiklikler sınav kapsamı dışındadır.
            {" "}<a className="misto-link-gold" href={EXAM_REFERENCES.legislationCutoff}>İSGGM sınav kapsamı duyurusu</a>
          </p>
          <p>
            Konu ağırlıkları, ÖSYM’nin 2025 işyeri hekimliği kılavuzundaki yaklaşık dağılıma dayanır.
            Sitedeki sorular özgündür. Denemeler arasında karma sınavlar ve belirli konulara ağırlık veren çalışmalar bulunur.
            {" "}<a className="misto-link-gold" href={EXAM_REFERENCES.sampleDistribution}>2025 konu dağılımı</a>
            {" · "}<a className="misto-link-gold" href={EXAM_REFERENCES.sampleBooklet}>ÖSYM’nin yayımladığı 2025 örnek soruları</a>
          </p>
          <p>
            Aşağıdaki bağlantılar temel eğitim programının 2–48 numaralı başlıklarını ilgili derslere bağlar.
            {" "}<a className="misto-link-gold" href={EXAM_REFERENCES.trainingProgram}>ÇSGB temel eğitim programı</a>
          </p>
          <ol start={2} className="list-decimal space-y-3 pl-6">
            {TRAINING_PROGRAM_TOPICS.map(([number, label, lessonIds]) => (
              <li key={number}>
                <div className="font-medium">{label}</div>
                <ul className="mt-1 space-y-1">
                  {lessonIds.map((id) => (
                    <li key={id}><Link href={`/learn/${id}`} className="misto-link-gold">{TOPIC_BY_ID[id].title}</Link></li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </details>

      {/* Numbered Chapters & Topics (exact Deutscher Kater editorial syllabus) */}
      <div className="space-y-11">
        {filteredChapters.map(({ chapter, topics }) => (
          <section key={chapter.id} id={chapter.id} className="scroll-mt-20">
            <div className="grid grid-cols-1 sm:grid-cols-[64px_1fr] gap-2 sm:gap-5 items-start">
              <div
                className="font-serif-editorial text-3xl sm:text-[2.1rem] font-semibold leading-none pt-1"
                style={{ color: "var(--subtle)" }}
              >
                {chapter.number}
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-semibold leading-snug">
                    {chapter.title}
                  </h2>
                  <span
                    className="text-xs font-mono-tabular"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {chapter.examWeightLabel}
                  </span>
                </div>
                <p className="text-sm mt-1 mb-4" style={{ color: "var(--muted)" }}>
                  {chapter.subtitle}
                </p>

                <div className="border-t" style={{ borderColor: "var(--line)" }}>
                  {topics.map((topic) => {
                    const isRead = state.readTopicIds.includes(topic.id);
                    const mastery = state.topicMastery[topic.id];
                    return (
                      <Link
                        key={topic.id}
                        href={`/learn/${topic.id}`}
                        className="misto-row-link"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {isRead && (
                              <CheckCircle2
                                size={15}
                                aria-hidden="true"
                                style={{ color: "var(--success)" }}
                                className="shrink-0"
                              />
                            )}
                            <span className="text-[0.97rem] font-semibold">
                              {topic.title}
                            </span>
                          </div>
                          <div
                            className="text-xs sm:text-sm mt-1 flex flex-wrap items-center gap-x-3 gap-y-1"
                            style={{ color: "var(--muted)" }}
                          >
                            <span>{topic.subtitle}</span>
                            <span className="font-mono-tabular text-xs">
                              · {topic.readingMinutes} dk
                            </span>
                            <span
                              className="inline-flex items-center gap-1 text-[11px]"
                              style={{ color: "var(--accent-gold)" }}
                            >
                              <Volume2 size={12} aria-hidden="true" />
                              <span>Sesli ders</span>
                            </span>
                            {mastery && (
                              <span
                                className="text-[11px] px-2 py-0.5 rounded"
                                style={{
                                  background: "var(--accent-soft)",
                                  color: "var(--accent-gold)",
                                }}
                              >
                                {MASTERY_LABELS[mastery]}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                          style={{ color: "var(--muted)" }}
                          className="shrink-0"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        ))}

        {filteredChapters.length === 0 && (
          <p className="text-sm text-center py-12" style={{ color: "var(--muted)" }}>
            Aramanızla eşleşen konu bulunamadı.
          </p>
        )}
      </div>
    </div>
  );
}
