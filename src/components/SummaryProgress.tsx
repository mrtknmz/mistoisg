"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SUMMARY_INDEX } from "@/data/summaryIndex";
import { useStudy } from "./StudyProvider";

export function SummaryDirectory() {
  const { state } = useStudy();
  const completed = SUMMARY_INDEX.filter(unit => state.readSummarySlugs.includes(unit.slug)).length;
  return (
    <section aria-label="Özet konuları" className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-serif-editorial text-2xl">Konular</h2>
        <span className="text-sm" style={{ color: "var(--muted)" }}>{completed} / {SUMMARY_INDEX.length} okundu</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {SUMMARY_INDEX.map(unit => (
          <Link key={unit.slug} href={"/ozet-calisma/" + unit.slug}
            className="misto-card p-5 flex justify-between items-start gap-3 group">
            <div>
              <h3 className="font-serif-editorial text-xl group-hover:underline">{unit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{unit.focus}</p>
              {state.readSummarySlugs.includes(unit.slug) && <span className="mt-2 inline-flex items-center gap-1 text-xs"><Check size={14} aria-hidden />Okundu</span>}
            </div>
            <ArrowRight size={16} className="mt-1 shrink-0" aria-hidden />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SummaryReadButton({ slug }: { slug: string }) {
  const { state, dispatch } = useStudy();
  const read = state.readSummarySlugs.includes(slug);
  return (
    <button type="button" className="misto-btn-secondary" aria-pressed={read}
      onClick={() => dispatch({ type: "TOGGLE_READ_SUMMARY", slug })}>
      {read && <Check size={16} aria-hidden />}{read ? "Okundu işaretini kaldır" : "Okundu olarak işaretle"}
    </button>
  );
}
