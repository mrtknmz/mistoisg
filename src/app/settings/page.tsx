"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { ThemeChoice, useStudy } from "@/components/StudyProvider";
import { readLegacyProgress } from "@/lib/storage";
import { UserProgressState } from "@/types/study";

export default function SettingsPage() {
  const { state, dispatch, syncProgress, theme, setTheme } = useStudy();
  const [dailyMinutes, setDailyMinutes] = useState(state.preferences.dailyMinutes);
  const [dailyXpGoal, setDailyXpGoal] = useState(state.preferences.dailyXpGoal);
  const [preferredTime, setPreferredTime] = useState(state.preferences.preferredTime);
  const [examDate, setExamDate] = useState(state.preferences.examDate);
  const [suggestShorter, setSuggestShorter] = useState(
    state.preferences.suggestShorterForNew
  );
  const [savedToast, setSavedToast] = useState("");
  const [isErrorToast, setIsErrorToast] = useState(false);
  const [legacyProgress, setLegacyProgress] = useState<UserProgressState | null>(null);
  const resetDialogRef = useRef<HTMLDialogElement>(null);
  const resetTitleId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const username = state.profile?.username;

  useEffect(() => {
    setLegacyProgress(username ? readLegacyProgress(username) : null);
  }, [username]);

  // Keep form fields synchronized after JSON import or full progress reset
  useEffect(() => {
    setDailyMinutes(state.preferences.dailyMinutes);
    setDailyXpGoal(state.preferences.dailyXpGoal);
    setPreferredTime(state.preferences.preferredTime);
    setExamDate(state.preferences.examDate);
    setSuggestShorter(state.preferences.suggestShorterForNew);
  }, [state.preferences]);

  const showToast = (msg: string, isErr = false) => {
    setIsErrorToast(isErr);
    setSavedToast(msg);
    setTimeout(() => setSavedToast(""), 3000);
  };

  const confirmSave = async (message: string) => {
    if (await syncProgress()) showToast(message);
    else showToast("İlerleme kaydedilemedi. Hesap menüsünden yeniden deneyebilirsin.", true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: "UPDATE_PREFERENCES",
      patch: {
        dailyMinutes: Math.max(15, Math.min(480, Number(dailyMinutes) || 90)),
        dailyXpGoal: Math.max(30, Math.min(1000, Number(dailyXpGoal) || 120)),
        preferredTime,
        examDate: examDate || "2026-12-13",
        suggestShorterForNew: suggestShorter,
      },
    });
    void confirmSave("Tercihler kaydedildi.");
  };

  const handleExport = (progress: UserProgressState, prefix = "mistoisg-yedek") => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${prefix}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProgressState;
        if (parsed && Array.isArray(parsed.readTopicIds)) {
          dispatch({ type: "IMPORT_STATE", state: parsed });
          void confirmSave("Yedek hesaba geri yüklendi.");
        } else {
          showToast("Geçersiz yedek biçimi (MistoISG yedeği bulunamadı).", true);
        }
      } catch {
        showToast("Geçersiz JSON yedek dosyası.", true);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl space-y-9 pb-14">
      <header className="space-y-1.5">
        <h1 className="font-serif-editorial text-3xl font-semibold">Ayarlar</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Günlük çalışma hedeflerini, sınav tarihini, görünüm temasını ve veri yedeklerini yönet.
        </p>
      </header>

      <form onSubmit={handleSave} className="misto-card p-6 space-y-5">
        <h2 className="font-serif-editorial text-xl font-semibold">
          Çalışma Tercihleri
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pref-minutes" className="block text-sm font-medium mb-1.5">
              Günlük çalışma hedefi (dakika)
            </label>
            <input
              id="pref-minutes"
              type="number"
              min={15}
              max={480}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="misto-input font-mono-tabular"
            />
          </div>

          <div>
            <label htmlFor="pref-xp" className="block text-sm font-medium mb-1.5">
              Günlük XP hedefi
            </label>
            <input
              id="pref-xp"
              type="number"
              min={30}
              max={1000}
              step={10}
              value={dailyXpGoal}
              onChange={(e) => setDailyXpGoal(Number(e.target.value))}
              className="misto-input font-mono-tabular"
            />
          </div>

          <div>
            <label htmlFor="pref-time" className="block text-sm font-medium mb-1.5">
              Tercih edilen çalışma saati
            </label>
            <input
              id="pref-time"
              type="time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="misto-input font-mono-tabular"
            />
          </div>

          <div>
            <label htmlFor="pref-exam-date" className="block text-sm font-medium mb-1.5">
              Hedef sınav tarihi
            </label>
            <input
              id="pref-exam-date"
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="misto-input font-mono-tabular"
            />
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={suggestShorter}
            onChange={(e) => setSuggestShorter(e.target.checked)}
            className="w-4 h-4 accent-[var(--accent-gold)]"
          />
          <span>Yeni konular için daha kısa çalışma süreleri öner</span>
        </label>

        <div className="flex items-center gap-4 pt-2">
          <button type="submit" className="misto-btn-primary text-sm">
            Tercihleri kaydet
          </button>
          <span
            className="text-xs"
            aria-live="polite"
            style={{ color: isErrorToast ? "var(--danger)" : "var(--success)" }}
          >
            {savedToast}
          </span>
        </div>
      </form>

      {/* Three-State Theme Selector (modern-web-guidance: dark-mode-toggle) */}
      <section className="misto-card p-6 space-y-4">
        <h2 className="font-serif-editorial text-xl font-semibold">Görünüm Teması</h2>
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          Sistem seçeneği işletim sisteminin tercihini izler; Koyu veya Açık seçimi tarayıcıda saklanır.
        </p>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Tema seçimi">
          {(
            [
              ["dark", "Koyu (Obsidyen & Pirinç)"],
              ["light", "Açık (Sıcak Parşömen)"],
              ["system", "Sistem (Otomatik)"],
            ] as [ThemeChoice, string][]
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={theme === val}
              onClick={() => setTheme(val)}
              className="px-4 py-2.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{
                background: theme === val ? "var(--accent-soft)" : "var(--panel)",
                borderColor: theme === val ? "var(--accent-edge)" : "var(--line)",
                color: theme === val ? "var(--accent-gold)" : "var(--text)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Data Backup & Reset */}
      <section className="misto-card p-6 space-y-4">
        <h2 className="font-serif-editorial text-xl font-semibold">
          İlerleme Yedeği ve Sıfırlama
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
          Ders, soru, kart ve deneme ilerlemen hesabınla eşitlenir. Aynı hesapla başka bir cihazda kaldığın yerden devam edebilirsin. JSON yedeğini ayrıca indirebilir veya önceki bir yedeği geri yükleyebilirsin.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleExport(state)}
            className="misto-btn-secondary text-xs"
          >
            <Download size={14} aria-hidden="true" />
            <span>İlerlemeyi indir (JSON)</span>
          </button>

          {legacyProgress && JSON.stringify(legacyProgress) !== JSON.stringify(state) && (
            <button type="button" className="misto-btn-secondary text-xs" onClick={() => handleExport(legacyProgress, "mistoisg-eski-yedek")}>
              <Download size={14} aria-hidden="true" />
              Eski tarayıcı yedeğini indir
            </button>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="misto-btn-secondary text-xs"
          >
            <Upload size={14} aria-hidden="true" />
            <span>Yedekten geri yükle</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => resetDialogRef.current?.showModal()}
            className="misto-btn-secondary text-xs ml-auto"
            style={{ color: "var(--danger)", borderColor: "var(--danger)" }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>İlerlemeyi sıfırla</span>
          </button>
        </div>
      </section>

      {/* Native <dialog> Reset Confirmation (autofocus on safe Cancel action per modern-web-guidance: dialog) */}
      <dialog ref={resetDialogRef} className="misto-dialog" aria-labelledby={resetTitleId}>
        <div className="p-6 space-y-4">
          <h2 id={resetTitleId} className="font-serif-editorial text-xl font-semibold">
            Tüm çalışma ilerlemesi sıfırlansın mı?
          </h2>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Okunan konular, özet alıştırmaları, soru yanıt geçmişi, kart tekrarları, XP ve notlar silinecektir. Bu işlem geri alınamaz.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              autoFocus
              onClick={() => resetDialogRef.current?.close()}
              className="misto-btn-secondary text-sm"
            >
              Vazgeç
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "RESET_PROGRESS" });
                resetDialogRef.current?.close();
                void confirmSave("Hesap ilerlemesi sıfırlandı.");
              }}
              className="px-4 py-2 rounded-lg text-sm font-semibold border cursor-pointer"
              style={{
                background: "var(--danger-soft)",
                borderColor: "var(--danger)",
                color: "var(--danger)",
              }}
            >
              Evet, sıfırla
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
