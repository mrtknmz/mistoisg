"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { QuestionReference } from "@/components/QuestionReference";
import { useStudy } from "@/components/StudyProvider";
import {
  CHAPTER_BY_ID,
  CHAPTERS,
  getQuestionsByChapter,
  getQuestionsByTopic,
  QUESTION_BY_ID,
  QUESTIONS,
  TOPIC_BY_ID,
} from "@/data";
import { getActiveWrongQuestionIds } from "@/lib/storage";
import {
  CONFIDENCE_LABELS,
  ConfidenceLevel,
  Question,
} from "@/types/study";

const LETTERS = ["A", "B", "C", "D", "E"] as const;

type StudyMode = "mixed" | "errors" | "clinical" | "update2026" | "calc";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clampCount(raw: string | null): number {
  const n = Number(raw ?? "5");
  if (!Number.isFinite(n) || n < 1) return 5;
  return Math.min(50, Math.round(n));
}

function StudyRunnerInner() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();
  const { state, dispatch } = useStudy();

  const initialMode = (searchParams.get("mode") as StudyMode | null) ?? "mixed";
  const initialChapter = searchParams.get("chapter") ?? "";
  const initialTopic = searchParams.get("topic") ?? "";
  const initialCount = clampCount(searchParams.get("count"));
  const hasAutoStart = Boolean(
    searchParams.get("mode") ||
      searchParams.get("chapter") ||
      searchParams.get("topic")
  );

  const [mode, setMode] = useState<StudyMode>(initialMode);
  const [chapterId, setChapterId] = useState<string>(initialChapter);
  const [topicId, setTopicId] = useState<string>(initialTopic);
  const [count, setCount] = useState<number>(initialCount);
  const [seed, setSeed] = useState(1);

  const [started, setStarted] = useState<boolean>(hasAutoStart);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel>("high");
  const [submitted, setSubmitted] = useState(false);

  const [sessionLog, setSessionLog] = useState<
    Array<{
      questionId: string;
      status: "correct" | "wrong" | "skipped";
      confidence?: ConfidenceLevel;
    }>
  >([]);

  // Sync in-route URL query changes (e.g. via ⌘K search or header shortcuts)
  useEffect(() => {
    const nextMode = (searchParams.get("mode") as StudyMode | null) ?? "mixed";
    const nextChapter = searchParams.get("chapter") ?? "";
    const nextTopic = searchParams.get("topic") ?? "";
    const nextCount = clampCount(searchParams.get("count"));
    const shouldStart = Boolean(
      searchParams.get("mode") ||
        searchParams.get("chapter") ||
        searchParams.get("topic")
    );
    setMode(nextMode);
    setChapterId(nextChapter);
    setTopicId(nextTopic);
    setCount(nextCount);
    setStarted(shouldStart);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setSessionLog([]);
    setSeed((s) => s + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  const sessionQuestions: Question[] = useMemo(() => {
    void seed;
    let pool: Question[] = [];
    if (topicId) {
      pool = getQuestionsByTopic(topicId);
      if (pool.length < count) {
        const t = TOPIC_BY_ID[topicId];
        if (t) {
          const extras = getQuestionsByChapter(t.chapterId).filter(
            (q) => q.topicId !== topicId
          );
          pool = [...pool, ...shuffle(extras)];
        }
      }
    } else if (chapterId) {
      pool = shuffle(getQuestionsByChapter(chapterId));
    } else if (mode === "errors") {
      const wrongIds = getActiveWrongQuestionIds(state.attempts);
      pool = wrongIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
      if (pool.length === 0) pool = shuffle(QUESTIONS);
    } else if (mode === "clinical") {
      pool = shuffle(QUESTIONS.filter((q) => q.tag === "Klinik Vaka" || q.category === "saglik"));
    } else if (mode === "update2026") {
      const hot = QUESTIONS.filter(
        (q) => q.tag === "2025-2026 Mevzuat Güncel" || q.category === "mevzuat"
      );
      pool = shuffle(hot);
    } else if (mode === "calc") {
      const calcs = QUESTIONS.filter((q) => q.tag === "Sayısal Hesaplama");
      pool = [...shuffle(calcs), ...shuffle(QUESTIONS.filter((q) => q.tag !== "Sayısal Hesaplama"))];
    } else {
      pool = shuffle(QUESTIONS);
    }
    return pool.slice(0, Math.min(count, pool.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, chapterId, mode, count, seed]);

  const startFreshSession = () => {
    setSeed((s) => s + 1);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setSessionLog([]);
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="max-w-2xl space-y-7 pb-12">
        <header>
          <h1 className="font-serif-editorial text-3xl font-semibold">
            Yeni çalışma oluştur
          </h1>
          <p className="text-sm mt-1.5" style={{ color: "var(--muted)" }}>
            Konuyu, soru türünü ve kaç soru çözmek istediğini seç. Her yanıttan sonra gerekçeyi okuyabilirsin.
          </p>
        </header>

        <div className="misto-hero-card p-6 space-y-6">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--accent-gold)" }}>
              Çalışma Modu
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["mixed", "Karma (Tüm Müfredat)"],
                  ["clinical", "Klinik Vakalar"],
                  ["update2026", "2025–2026 Mevzuat"],
                  ["calc", "Sayısal Hesaplamalar"],
                  ["errors", "Önceki Hatalar"],
                ] as [StudyMode, string][]
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setMode(val);
                    setChapterId("");
                    setTopicId("");
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer"
                  style={{
                    background:
                      mode === val && !chapterId ? "var(--accent-soft)" : "var(--panel)",
                    borderColor:
                      mode === val && !chapterId ? "var(--accent-edge)" : "var(--line)",
                    color:
                      mode === val && !chapterId ? "var(--accent-gold)" : "var(--text)",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="study-chapter-select"
              className="block text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--accent-gold)" }}
            >
              Veya Belirli Bir Bölüm Seç
            </label>
            <select
              id="study-chapter-select"
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setTopicId("");
              }}
              className="misto-input text-sm"
            >
              <option value="">Tüm bölümler (Moda göre)</option>
              {CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  Bölüm {c.number} · {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--accent-gold)" }}>
              Soru Sayısı
            </span>
            <div className="flex gap-2">
              {[5, 10, 15, 20].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCount(n)}
                  className="px-4 py-2 rounded-lg text-sm font-mono-tabular border cursor-pointer"
                  style={{
                    background: count === n ? "var(--accent-soft)" : "var(--panel)",
                    borderColor: count === n ? "var(--accent-edge)" : "var(--line)",
                    color: count === n ? "var(--accent-gold)" : "var(--text)",
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={startFreshSession}
            className="misto-btn-primary"
          >
            <span>Çalışmayı başlat</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  // Completed View (exact Deutscher Kater completion recap)
  const isFinished = currentIdx >= sessionQuestions.length;
  if (isFinished) {
    const correctCount = sessionLog.filter((l) => l.status === "correct").length;
    const wrongCount = sessionLog.filter((l) => l.status === "wrong").length;
    const skippedCount = sessionLog.filter((l) => l.status === "skipped").length;
    const xpEarned = correctCount * 15 + wrongCount * 5;

    return (
      <div className="max-w-2xl space-y-7 pb-14">
        <div className="space-y-3">
          <div className="text-xs font-mono-tabular" style={{ color: "var(--muted)" }}>
            {sessionQuestions.length} / {sessionQuestions.length}
          </div>
          <div className="h-1.5 w-full rounded-full" style={{ background: "var(--success)" }} />
        </div>

        <section className="misto-hero-card p-6 sm:p-7 space-y-3">
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold">
            Çalışma tamamlandı
          </h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {correctCount} doğru, {wrongCount} yanlış, {skippedCount} geçildi ·{" "}
            <strong style={{ color: "var(--accent-gold)" }}>+{xpEarned} XP</strong> kazanıldı.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startFreshSession}
              className="misto-btn-primary text-sm"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Yeni oturum başlat</span>
            </button>
            <Link href="/today" className="misto-btn-secondary text-sm">
              Bugün’e dön
            </Link>
            <Link href="/errors" className="misto-btn-secondary text-sm">
              Yanıt geçmişi
            </Link>
          </div>
        </section>

        <section className="border-t" style={{ borderColor: "var(--line)" }}>
          {sessionQuestions.map((q, idx) => {
            const log = sessionLog[idx];
            return (
              <div
                key={q.id}
                className="py-3.5 border-b flex items-center justify-between gap-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium line-clamp-1">
                    {idx + 1}. {q.goalTitle}
                  </div>
                  <div className="text-xs mt-0.5 line-clamp-1" style={{ color: "var(--muted)" }}>
                    {q.stem}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs">
                  {log?.status === "correct" && (
                    <span style={{ color: "var(--success)" }} className="font-semibold">
                      Doğru
                    </span>
                  )}
                  {log?.status === "wrong" && (
                    <span style={{ color: "var(--danger)" }} className="font-semibold">
                      Yanlış
                    </span>
                  )}
                  {log?.status === "skipped" && (
                    <span style={{ color: "var(--muted)" }}>Geçildi</span>
                  )}
                  <Link href={`/learn/${q.topicId}`} className="misto-link-gold text-xs">
                    Ders →
                  </Link>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  const question = sessionQuestions[currentIdx];
  const chapter = CHAPTER_BY_ID[question.chapterId];
  const progressPct = Math.round((currentIdx / sessionQuestions.length) * 100);
  const isCorrect = submitted && selectedOption === question.correctIndex;
  const isHighConfidenceWrong =
    submitted &&
    !isCorrect &&
    (confidence === "certain" || confidence === "high");

  const handleEvaluate = () => {
    if (selectedOption === null || submitted) return;
    setSubmitted(true);
    dispatch({
      type: "RECORD_ATTEMPT",
      questionId: question.id,
      chapterId: question.chapterId,
      topicId: question.topicId,
      selectedIndex: selectedOption,
      correctIndex: question.correctIndex,
      confidence,
      source: "study",
    });
    setSessionLog((prev) => [
      ...prev,
      {
        questionId: question.id,
        status: selectedOption === question.correctIndex ? "correct" : "wrong",
        confidence,
      },
    ]);
  };

  const handleSkip = () => {
    if (submitted) return;
    setSessionLog((prev) => [...prev, { questionId: question.id, status: "skipped" }]);
    setSelectedOption(null);
    setSubmitted(false);
    setCurrentIdx((i) => i + 1);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setSubmitted(false);
    setCurrentIdx((i) => i + 1);
  };

  return (
    <div className="max-w-3xl space-y-6 pb-14">
      {/* Header + Green Progress Bar (exact Deutscher Kater /study style) */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tabular" style={{ color: "var(--muted)" }}>
              {currentIdx} / {sessionQuestions.length}
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-[1.8rem] font-semibold mt-0.5">
              {sessionQuestions.length} soruluk çalışma
            </h1>
            <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--muted)" }}>
              Bölüm {chapter?.number} · {chapter?.title}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setTopicId("");
              setStarted(false);
            }}
            className="misto-btn-secondary text-xs shrink-0"
          >
            Yeni çalışma
          </button>
        </div>

        <div
          className="h-1.5 w-full rounded-full overflow-hidden"
          style={{ background: "var(--raised)" }}
          role="progressbar"
          aria-valuenow={currentIdx}
          aria-valuemin={0}
          aria-valuemax={sessionQuestions.length}
        >
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progressPct}%`, background: "var(--success)" }}
          />
        </div>
      </div>

      {/* Learning Goal + Related Lesson shortcut */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 pt-1">
        <h2 className="font-serif-editorial text-lg font-semibold">
          {question.goalTitle}
        </h2>
        <Link href={`/learn/${question.topicId}`} className="misto-link-gold text-xs">
          İlgili ders →
        </Link>
      </div>

      {/* Question Card */}
      <section className="misto-card p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span
            className="px-2 py-0.5 rounded font-medium"
            style={{ background: "var(--accent-soft)", color: "var(--accent-gold)" }}
          >
            {question.tag}
          </span>
          <span
            className="px-2 py-0.5 rounded border"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            {question.difficulty}
          </span>
        </div>

        <p className="text-[1rem] sm:text-[1.06rem] leading-relaxed font-medium">
          {question.stem}
        </p>

        {/* 5 GAZİÖDM Radio Cards */}
        <fieldset className="space-y-2.5 border-0 p-0 m-0" disabled={submitted}>
          <legend className="text-xs mb-2" style={{ color: "var(--muted)" }}>
            Seçenekler (A–E)
          </legend>
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightAnswer = idx === question.correctIndex;

            let borderCol = "var(--line)";
            let bgCol = "transparent";
            if (submitted) {
              if (isRightAnswer) {
                borderCol = "var(--success)";
                bgCol = "var(--success-soft)";
              } else if (isSelected && !isRightAnswer) {
                borderCol = "var(--danger)";
                bgCol = "var(--danger-soft)";
              }
            } else if (isSelected) {
              borderCol = "var(--accent-gold)";
              bgCol = "var(--accent-soft)";
            }

            return (
              <label
                key={idx}
                className="flex items-start gap-3.5 p-3.5 rounded-[10px] border transition-colors cursor-pointer"
                style={{ borderColor: borderCol, background: bgCol }}
              >
                <input
                  type="radio"
                  name={`q-${question.id}`}
                  value={idx}
                  checked={isSelected}
                  onChange={() => setSelectedOption(idx)}
                  className="mt-1 accent-[var(--accent-gold)]"
                />
                <span className="text-sm leading-relaxed">
                  <strong className="font-mono-tabular mr-2" style={{ color: "var(--accent-gold)" }}>
                    {LETTERS[idx]})
                  </strong>
                  {opt}
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* Confidence Calibration Dropdown (signature Deutscher Kater mechanic!) */}
        {!submitted && (
          <div className="space-y-4 pt-2">
            <div>
              <label
                htmlFor="confidence-select"
                className="block text-sm font-semibold mb-2"
              >
                Yanıtından ne kadar eminsin?
              </label>
              <select
                id="confidence-select"
                value={confidence}
                onChange={(e) => setConfidence(e.target.value as ConfidenceLevel)}
                className="misto-input text-sm"
              >
                {(Object.keys(CONFIDENCE_LABELS) as ConfidenceLevel[]).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {CONFIDENCE_LABELS[lvl]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleEvaluate}
                disabled={selectedOption === null}
                className="misto-btn-primary flex-1 sm:flex-none sm:min-w-[220px]"
              >
                Yanıtımı değerlendir
              </button>
              <button
                type="button"
                onClick={handleSkip}
                className="text-xs underline underline-offset-4 bg-transparent border-0 cursor-pointer"
                style={{ color: "var(--muted)" }}
              >
                Bu soruyu geç
              </button>
            </div>
          </div>
        )}

        {/* Instant Detailed Feedback Banner */}
        {submitted && (
          <div
            aria-live="polite"
            className="p-5 rounded-xl border space-y-3"
            style={{
              background: isCorrect ? "var(--success-soft)" : "var(--danger-soft)",
              borderColor: isCorrect ? "var(--success)" : "var(--danger)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-2 font-serif-editorial text-lg font-semibold"
                style={{ color: isCorrect ? "var(--success)" : "var(--danger)" }}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <span>Doğru (+15 XP)</span>
                  </>
                ) : (
                  <>
                    <XCircle size={20} aria-hidden="true" />
                    <span>Yanlış · Doğru yanıt: {LETTERS[question.correctIndex]}</span>
                  </>
                )}
              </div>
              <span className="text-xs font-mono-tabular" style={{ color: "var(--muted)" }}>
                Güven: {CONFIDENCE_LABELS[confidence]}
              </span>
            </div>

            {isHighConfidenceWrong && (
              <div
                className="flex items-start gap-2 text-xs p-2.5 rounded-lg border"
                style={{
                  background: "var(--panel)",
                  borderColor: "var(--warning)",
                  color: "var(--warning)",
                }}
              >
                <AlertCircle size={15} aria-hidden="true" className="shrink-0 mt-0.5" />
                <span>
                  <strong>Yüksek Güvenli Yanılgı:</strong> Bu soruda yüksek güvenle hatalı seçenek işaretledin; <strong>Yanıtlar</strong> sekmesinden bu kavramı yeniden gözden geçirmen yararlı olacaktır.
                </span>
              </div>
            )}

            <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>
              {question.explanation}
            </p>

            <QuestionReference question={question} />

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <Link href={`/learn/${question.topicId}`} className="misto-link-gold text-xs">
                İlgili dersi aç →
              </Link>
              <button
                type="button"
                onClick={handleNext}
                className="misto-btn-primary text-sm"
              >
                <span>
                  {currentIdx + 1 === sessionQuestions.length
                    ? "Oturumu bitir"
                    : "Sonraki soru"}
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function StudyPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm" style={{ color: "var(--muted)" }}>
          Çalışma hazırlanıyor…
        </div>
      }
    >
      <StudyRunnerInner />
    </Suspense>
  );
}
