"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { FileSpreadsheet, X } from "lucide-react";
import { QUICK_REFERENCE_TABS } from "@/data";

interface QuickRefDialogProps {
  open: boolean;
  onClose: () => void;
}

export function QuickRefDialog({ open, onClose }: QuickRefDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [activeTab, setActiveTab] = useState(QUICK_REFERENCE_TABS[0].id);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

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

  const currentTab =
    QUICK_REFERENCE_TABS.find((t) => t.id === activeTab) ??
    QUICK_REFERENCE_TABS[0];

  return (
    <dialog
      ref={dialogRef}
      className="misto-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div
        className="flex items-center justify-between gap-3 px-5 py-4 border-b"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex items-center gap-2.5">
          <FileSpreadsheet
            size={18}
            aria-hidden="true"
            style={{ color: "var(--accent-gold)" }}
          />
          <h2 id={titleId} className="font-serif-editorial text-lg font-semibold">
            Hızlı Mevzuat ve Sınır Değer Tablosu
          </h2>
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Hızlı tabloyu kapat"
          className="p-1.5 rounded-lg hover:opacity-80 cursor-pointer"
          style={{ color: "var(--muted)" }}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex flex-wrap gap-2 px-5 py-3 border-b"
        style={{ borderColor: "var(--line)", background: "var(--raised)" }}
        role="tablist"
        aria-label="Hızlı tablo kategorileri"
      >
        {QUICK_REFERENCE_TABS.map((tab) => {
          const active = tab.id === currentTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
              style={{
                background: active ? "var(--accent-soft)" : "transparent",
                color: active ? "var(--accent-gold)" : "var(--muted)",
                border: active
                  ? "1px solid var(--accent-edge)"
                  : "1px solid transparent",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-y-auto p-5" style={{ maxHeight: "62dvh" }}>
        <div className="divide-y" style={{ borderColor: "var(--line)" }}>
          {currentTab.rows.map((row) => (
            <div
              key={row.k}
              className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="text-sm font-medium" style={{ color: "var(--text)" }}>
                {row.k}
              </div>
              <div
                className="text-xs sm:text-sm sm:text-right font-mono-tabular"
                style={{ color: "var(--accent-gold)" }}
              >
                {row.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}
