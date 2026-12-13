"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { COMPARISONS, TOPIC_BY_ID } from "@/data";

function CompareInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pairSlug = searchParams.get("pair");
  const activePair = pairSlug
    ? COMPARISONS.find((c) => c.slug === pairSlug)
    : null;

  if (activePair) {
    return (
      <div className="space-y-7 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push("/compare")}
            className="inline-flex items-center gap-1.5 text-sm bg-transparent border-0 cursor-pointer hover:underline p-0"
            style={{ color: "var(--muted)" }}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Tüm karşılaştırmalar</span>
          </button>
          <Link href="/errors" className="misto-link-gold text-sm">
            Yanıtlarım →
          </Link>
        </div>

        <header className="space-y-2">
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold">
            {activePair.title}
          </h1>
          <p className="text-sm sm:text-base" style={{ color: "var(--muted)" }}>
            {activePair.summary}
          </p>
        </header>

        <section className="misto-hero-card p-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <caption className="visually-hidden">{activePair.title}</caption>
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--line-strong)" }}>
                {activePair.columns.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="py-2.5 pr-4 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--line)" }}>
              {activePair.rows.map((row, idx) => (
                <tr key={idx} style={{ borderColor: "var(--line)" }}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-3.5 pr-4 align-top ${
                        cIdx === 0 ? "font-semibold" : ""
                      }`}
                      style={{
                        color: cIdx === 0 ? "var(--text)" : "var(--muted)",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside
          className="p-5 rounded-xl border space-y-2"
          style={{
            background: "var(--danger-soft)",
            borderColor: "var(--danger)",
          }}
        >
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--danger)" }}
          >
            <AlertTriangle size={15} aria-hidden="true" />
            <span>Sık Karıştırılan Ayrım</span>
          </div>
          <p className="text-sm leading-relaxed">{activePair.examTrap}</p>
        </aside>

        {activePair.mnemonic && (
          <aside
            className="p-5 rounded-xl border space-y-2"
            style={{
              background: "var(--accent-soft)",
              borderColor: "var(--accent-edge)",
            }}
          >
            <div
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent-gold)" }}
            >
              <Lightbulb size={15} aria-hidden="true" />
              <span>Özet Hatırlatma</span>
            </div>
            <p className="text-sm font-medium leading-relaxed">
              {activePair.mnemonic}
            </p>
          </aside>
        )}

        <section className="space-y-3 pt-2">
          <h2 className="font-serif-editorial text-lg font-semibold">
            İlgili dersler ve alıştırmalar
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {activePair.relatedTopicIds.map((tid) => {
              const t = TOPIC_BY_ID[tid];
              if (!t) return null;
              return (
                <Link
                  key={tid}
                  href={`/learn/${tid}`}
                  className="misto-btn-secondary text-xs"
                >
                  {t.title} →
                </Link>
              );
            })}
            {activePair.relatedTopicIds[0] && (
              <Link
                href={`/study?topic=${activePair.relatedTopicIds[0]}&count=5`}
                className="misto-btn-primary text-xs py-2 px-4"
              >
                Bu konuda alıştırma yap →
              </Link>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-14">
      <header className="space-y-3 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
        <h1 className="font-serif-editorial text-3xl sm:text-[2.2rem] font-semibold">
          Karşılaştırmalar
        </h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          İşyeri Hekimliği sınavında adayların en sık karıştırdığı {COMPARISONS.length} kritik mevzuat, süre, toksikoloji ve klinik ayrımı.
        </p>
        <div>
          <Link href="/errors" className="misto-link-gold text-sm">
            Yanıtlarım →
          </Link>
        </div>
      </header>

      <div className="divide-y" style={{ borderColor: "var(--line)" }}>
        {COMPARISONS.map((cmp) => (
          <Link
            key={cmp.id}
            href={`/compare?pair=${cmp.slug}`}
            className="misto-row-link items-start py-5"
          >
            <div className="min-w-0 pr-4">
              <h2 className="text-lg font-semibold leading-snug">{cmp.title}</h2>
              <p
                className="text-sm mt-1.5 leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {cmp.summary}
              </p>
            </div>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="mt-1 shrink-0"
              style={{ color: "var(--muted)" }}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm" style={{ color: "var(--muted)" }}>
          Karşılaştırmalar yükleniyor…
        </div>
      }
    >
      <CompareInner />
    </Suspense>
  );
}
