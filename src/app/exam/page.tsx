"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { QuestionReference } from "@/components/QuestionReference";
import { useStudy } from "@/components/StudyProvider";
import { MOCK_EXAMS, QUESTION_BY_ID } from "@/data";
import {
  EXAM_CATEGORY_META,
  ExamCategory,
  MockExamDefinition,
  MockExamResult,
} from "@/types/study";

const LETTERS = ["A", "B", "C", "D", "E"] as const;

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function MockExamPage() {
  const { state, dispatch } = useStudy();
  const [activeExam, setActiveExam] = useState<MockExamDefinition | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [qIdx, setQIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(75 * 60);
  const [result, setResult] = useState<MockExamResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong">("all");

  const confirmRef = useRef<HTMLDialogElement>(null);
  const confirmTitleId = useId();
  const answersRef = useRef<Record<string, number | null>>(answers);
  const secondsLeftRef = useRef<number>(secondsLeft);
  const finishedRef = useRef<boolean>(false);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    secondsLeftRef.current = secondsLeft;
  }, [secondsLeft]);

  const examQuestions = useMemo(() => {
    if (!activeExam) return [];
    return activeExam.questionIds
      .map((id) => QUESTION_BY_ID[id])
      .filter(Boolean);
  }, [activeExam]);

  const finishExam = (autoTimeout = false) => {
    if (!activeExam || finishedRef.current) return;
    finishedRef.current = true;
    if (confirmRef.current?.open) confirmRef.current.close();
    const currentAnswers = answersRef.current;
    const qs = activeExam.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    for (const q of qs) {
      const sel = currentAnswers[q.id];
      if (sel === null || sel === undefined) {
        blankCount++;
      } else {
        if (sel === q.correctIndex) correctCount++;
        else wrongCount++;
        dispatch({
          type: "RECORD_ATTEMPT",
          questionId: q.id,
          chapterId: q.chapterId,
          topicId: q.topicId,
          selectedIndex: sel,
          correctIndex: q.correctIndex,
          confidence: "none",
          source: "exam",
          skipRewards: true,
        });
      }
    }

    const score = Math.round((correctCount / qs.length) * 100);
    const durationSeconds = autoTimeout
      ? activeExam.durationMinutes * 60
      : activeExam.durationMinutes * 60 - secondsLeftRef.current;

    const mockRes: MockExamResult = {
      id: `exam-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      completedAt: new Date().toISOString(),
      durationSeconds,
      totalQuestions: qs.length,
      correctCount,
      wrongCount,
      blankCount,
      score,
      passed: score >= 70,
      answers: { ...currentAnswers },
    };

    dispatch({ type: "SAVE_MOCK_RESULT", result: mockRes });
    setResult(mockRes);
  };

  // Countdown timer (pure state decrement; auto-submit handled cleanly in separate effect)
  useEffect(() => {
    if (!activeExam || result) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, result]);

  useEffect(() => {
    if (activeExam && !result && secondsLeft === 0) {
      finishExam(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, result, secondsLeft]);

  const startExam = (exam: MockExamDefinition) => {
    finishedRef.current = false;
    answersRef.current = {};
    secondsLeftRef.current = exam.durationMinutes * 60;
    setActiveExam(exam);
    setAnswers({});
    setFlagged({});
    setQIdx(0);
    setSecondsLeft(exam.durationMinutes * 60);
    setResult(null);
  };

  // ================= RESULT SCORECARD =================
  if (activeExam && result) {
    const cats: ExamCategory[] = ["saglik", "mevzuat", "genel-isg", "hukuk", "teknik"];
    const catBreakdown = cats.map((cat) => {
      const catQs = examQuestions.filter((q) => q.category === cat);
      const catCorrect = catQs.filter((q) => result.answers[q.id] === q.correctIndex).length;
      return {
        cat,
        label: EXAM_CATEGORY_META[cat].shortLabel,
        total: catQs.length,
        correct: catCorrect,
      };
    }).filter((x) => x.total > 0);

    const reviewList =
      reviewFilter === "wrong"
        ? examQuestions.filter((q) => result.answers[q.id] !== q.correctIndex)
        : examQuestions;

    return (
      <div className="space-y-8 pb-14">
        <section
          className="misto-hero-card p-6 sm:p-8 space-y-5"
          style={{
            borderTopColor: result.passed ? "var(--success)" : "var(--danger)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{
                  background: result.passed ? "var(--success-soft)" : "var(--danger-soft)",
                  color: result.passed ? "var(--success)" : "var(--danger)",
                }}
              >
                <Award size={14} aria-hidden="true" />
                {result.passed ? "BAŞARILI (70+ BARAJI GEÇİLDİ)" : "BARAJ ALTI (<70 PUAN)"}
              </span>
              <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold mt-3">
                {result.examTitle}
              </h1>
              <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                Süre: {Math.max(1, Math.round(result.durationSeconds / 60))} dakika · +{result.passed ? 120 : 60} XP
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div
                className="font-serif-editorial text-5xl font-bold font-mono-tabular"
                style={{ color: result.passed ? "var(--success)" : "var(--danger)" }}
              >
                {result.score}
              </div>
              <div className="text-xs font-mono-tabular mt-1" style={{ color: "var(--muted)" }}>
                {result.correctCount} doğru · {result.wrongCount} yanlış · {result.blankCount} boş
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
            {catBreakdown.map((item) => {
              const pct = Math.round((item.correct / item.total) * 100);
              return (
                <div
                  key={item.cat}
                  className="p-3 rounded-lg border"
                  style={{ background: "var(--raised)", borderColor: "var(--line)" }}
                >
                  <div className="text-[11px]" style={{ color: "var(--muted)" }}>
                    {item.label}
                  </div>
                  <div className="text-base font-semibold font-mono-tabular mt-1">
                    {item.correct}/{item.total}
                  </div>
                  <div className="text-[11px] font-mono-tabular" style={{ color: pct >= 70 ? "var(--success)" : "var(--accent-gold)" }}>
                    %{pct}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => startExam(activeExam)}
              className="misto-btn-secondary text-sm"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Tekrar çöz</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setResult(null);
              }}
              className="misto-btn-primary text-sm"
            >
              Deneme listesine dön
            </button>
          </div>
        </section>

        {/* Full Solution Review */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif-editorial text-2xl font-semibold">
              Çözüm İncelemesi ({reviewList.length})
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter("all")}
                className="px-3 py-1.5 rounded-lg text-xs border cursor-pointer"
                style={{
                  background: reviewFilter === "all" ? "var(--accent-soft)" : "var(--panel)",
                  borderColor: reviewFilter === "all" ? "var(--accent-edge)" : "var(--line)",
                  color: reviewFilter === "all" ? "var(--accent-gold)" : "var(--muted)",
                }}
              >
                Tümü ({examQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("wrong")}
                className="px-3 py-1.5 rounded-lg text-xs border cursor-pointer"
                style={{
                  background: reviewFilter === "wrong" ? "var(--danger-soft)" : "var(--panel)",
                  borderColor: reviewFilter === "wrong" ? "var(--danger)" : "var(--line)",
                  color: reviewFilter === "wrong" ? "var(--danger)" : "var(--muted)",
                }}
              >
                Yanlış & Boş ({result.wrongCount + result.blankCount})
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {reviewList.map((q) => {
              const originalIndex = examQuestions.findIndex((x) => x.id === q.id);
              const userAns = result.answers[q.id];
              const isRight = userAns === q.correctIndex;
              return (
                <article key={q.id} className="misto-card p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-semibold" style={{ color: "var(--accent-gold)" }}>
                      Soru {originalIndex + 1} · {q.tag}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: isRight ? "var(--success)" : "var(--danger)" }}
                    >
                      {isRight ? (
                        <>
                          <CheckCircle2 size={14} aria-hidden="true" /> Doğru
                        </>
                      ) : (
                        <>
                          <XCircle size={14} aria-hidden="true" />{" "}
                          {userAns === null || userAns === undefined
                            ? "Boş"
                            : `Senin yanıtın: ${LETTERS[userAns]}`}{" "}
                          · Doğru: {LETTERS[q.correctIndex]}
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{q.stem}</p>
                  <div
                    className="text-xs sm:text-sm p-3.5 rounded-lg leading-relaxed"
                    style={{ background: "var(--raised)", color: "var(--text)" }}
                  >
                    <strong style={{ color: "var(--accent-gold)" }}>
                      {LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                    </strong>
                    <p className="mt-1.5" style={{ color: "var(--muted)" }}>
                      {q.explanation}
                    </p>
                    <QuestionReference question={q} />
                  </div>
                  <Link href={`/learn/${q.topicId}`} className="misto-link-gold text-xs inline-block">
                    İlgili dersi aç →
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ================= ACTIVE TIMED EXAM RUNNER =================
  if (activeExam && examQuestions.length > 0) {
    const q = examQuestions[qIdx];
    const answeredCount = Object.values(answers).filter(
      (v) => v !== null && v !== undefined
    ).length;
    const isLowTime = secondsLeft < 10 * 60;

    return (
      <div className="space-y-6 pb-14">
        {/* Sticky Exam Header */}
        <div className="misto-hero-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tabular" style={{ color: "var(--accent-gold)" }}>
              GAZİÖDM SİMÜLASYONU · SORU {qIdx + 1} / {examQuestions.length}
            </div>
            <h1 className="font-serif-editorial text-lg font-semibold mt-0.5">
              {activeExam.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono-tabular text-sm font-semibold"
              style={{
                borderColor: isLowTime ? "var(--danger)" : "var(--line)",
                background: isLowTime ? "var(--danger-soft)" : "var(--raised)",
                color: isLowTime ? "var(--danger)" : "var(--text)",
              }}
            >
              <Clock size={15} aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => confirmRef.current?.showModal()}
              className="misto-btn-primary text-xs py-2 px-4"
            >
              Sınavı Bitir ({answeredCount}/{examQuestions.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 items-start">
          {/* Active Question Panel */}
          <section className="misto-card p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span
                className="text-xs px-2.5 py-1 rounded font-medium"
                style={{ background: "var(--accent-soft)", color: "var(--accent-gold)" }}
              >
                {EXAM_CATEGORY_META[q.category].shortLabel} · {q.tag}
              </span>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                aria-pressed={Boolean(flagged[q.id])}
                className="misto-btn-secondary text-xs py-1.5 px-3"
                style={
                  flagged[q.id]
                    ? {
                        borderColor: "var(--warning)",
                        color: "var(--warning)",
                        background: "var(--warning-soft)",
                      }
                    : undefined
                }
              >
                <Flag size={13} aria-hidden="true" />
                <span>{flagged[q.id] ? "İşaretlendi" : "Sonra bak"}</span>
              </button>
            </div>

            <p className="text-[1.03rem] leading-relaxed font-medium">
              <span className="font-mono-tabular mr-2" style={{ color: "var(--accent-gold)" }}>
                {qIdx + 1}.
              </span>
              {q.stem}
            </p>

            <fieldset className="space-y-2.5 border-0 p-0 m-0">
              <legend className="visually-hidden">Soru {qIdx + 1} seçenekleri</legend>
              {q.options.map((opt, idx) => {
                const selected = answers[q.id] === idx;
                return (
                  <label
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-[10px] border cursor-pointer transition-colors"
                    style={{
                      borderColor: selected ? "var(--accent-gold)" : "var(--line)",
                      background: selected ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    <input
                      type="radio"
                      name={`exam-q-${q.id}`}
                      checked={selected}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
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

            <div className="pt-3 flex items-center justify-between gap-3 border-t" style={{ borderColor: "var(--line)" }}>
              <button
                type="button"
                disabled={qIdx === 0}
                onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                className="misto-btn-secondary text-xs"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Önceki</span>
              </button>

              {answers[q.id] !== undefined && answers[q.id] !== null && (
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: null }))}
                  className="text-xs underline bg-transparent border-0 cursor-pointer"
                  style={{ color: "var(--muted)" }}
                >
                  Seçimi temizle
                </button>
              )}

              <button
                type="button"
                disabled={qIdx === examQuestions.length - 1}
                onClick={() => setQIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                className="misto-btn-primary text-xs py-2 px-4"
              >
                <span>Sonraki</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* 1–50 Question Navigator Grid */}
          <aside className="misto-card p-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent-gold)" }}>
              Soru Paleti (1–50)
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {examQuestions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined && answers[item.id] !== null;
                const isCur = idx === qIdx;
                const isFlg = Boolean(flagged[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setQIdx(idx)}
                    className="h-8 rounded-md text-xs font-mono-tabular font-medium border cursor-pointer relative"
                    style={{
                      background: isCur
                        ? "var(--accent-gold)"
                        : isAns
                        ? "var(--accent-soft)"
                        : "var(--bg)",
                      color: isCur
                        ? "var(--on-accent)"
                        : isAns
                        ? "var(--accent-gold)"
                        : "var(--muted)",
                      borderColor: isFlg
                        ? "var(--warning)"
                        : isCur
                        ? "var(--accent-gold)"
                        : "var(--line)",
                    }}
                    aria-label={`Soru ${idx + 1}${isAns ? " yanıtlandı" : ""}${isFlg ? " işaretli" : ""}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Bu denemede puan doğru cevap sayısına göre hesaplanır.
            </p>
          </aside>
        </div>

        {/* Native <dialog> Exam Submit Confirmation (modern-web-guidance: dialog) */}
        <dialog ref={confirmRef} className="misto-dialog" aria-labelledby={confirmTitleId}>
          <div className="p-6 space-y-4">
            <h2 id={confirmTitleId} className="font-serif-editorial text-xl font-semibold">
              Deneme sınavını bitirmek istiyor musun?
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Şu ana kadar{" "}
              <strong style={{ color: "var(--text)" }}>
                {answeredCount} / {examQuestions.length}
              </strong>{" "}
              soruyu yanıtladın ({examQuestions.length - answeredCount} boş). Yanlış doğruyu götürmediği için boş soruları doldurup teslim etmek puanını artırabilir.
            </p>
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                autoFocus
                onClick={() => confirmRef.current?.close()}
                className="misto-btn-secondary text-sm"
              >
                Sınava devam et
              </button>
              <button
                type="button"
                onClick={() => finishExam(false)}
                className="misto-btn-primary text-sm"
              >
                Sınavı bitir ve puanla
              </button>
            </div>
          </div>
        </dialog>
      </div>
    );
  }

  // ================= MOCK EXAM CATALOG =================
  return (
    <div className="space-y-9 pb-14">
      <header className="space-y-2">
        <h1 className="font-serif-editorial text-3xl font-semibold">
          Deneme Sınavları (GAZİÖDM Formatı)
        </h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          13 Aralık 2026 İşyeri Hekimliği sınavı için denemeler. Her denemede 50 soru, 5 seçenek ve 75 dakika var. 70 puana 35 doğru cevapla ulaşılır.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_EXAMS.map((exam) => {
          const pastAttempts = state.mockResults.filter((r) => r.examId === exam.id);
          const best = pastAttempts.reduce(
            (acc, cur) => (cur.score > acc ? cur.score : acc),
            -1
          );
          return (
            <article key={exam.id} className="misto-hero-card p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded"
                  style={{
                    background: "var(--accent-soft)",
                    color: "var(--accent-gold)",
                  }}
                >
                  {exam.badge}
                </span>
                {best >= 0 && (
                  <span
                    className="text-xs font-mono-tabular font-semibold"
                    style={{ color: best >= 70 ? "var(--success)" : "var(--warning)" }}
                  >
                    En yüksek puan: {best} / 100
                  </span>
                )}
              </div>

              <h2 className="font-serif-editorial text-xl sm:text-2xl font-semibold">
                {exam.title}
              </h2>
              <p className="text-xs font-mono-tabular" style={{ color: "var(--accent-gold)" }}>
                {exam.subtitle}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {exam.description}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="misto-btn-primary text-sm"
                >
                  <Play size={15} aria-hidden="true" />
                  <span>Denemeyi başlat (75 dk)</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {state.mockResults.length > 0 && (
        <section>
          <h2 className="font-serif-editorial text-2xl font-semibold mb-3">
            Geçmiş Deneme Sonuçların
          </h2>
          <div className="border-t" style={{ borderColor: "var(--line)" }}>
            {state.mockResults.map((res) => (
              <div
                key={res.id}
                className="py-3.5 border-b flex flex-wrap items-center justify-between gap-3 text-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <div className="font-medium">{res.examTitle}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    {new Date(res.completedAt).toLocaleDateString("tr-TR")} ·{" "}
                    {res.correctCount}D / {res.wrongCount}Y / {res.blankCount}B
                  </div>
                </div>
                <span
                  className="font-mono-tabular font-semibold px-2.5 py-1 rounded text-xs"
                  style={{
                    background: res.passed ? "var(--success-soft)" : "var(--danger-soft)",
                    color: res.passed ? "var(--success)" : "var(--danger)",
                  }}
                >
                  {res.score} puan · {res.passed ? "GEÇTİ" : "BARAJ ALTI"}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
