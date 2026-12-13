"use client";

import { useEffect, useRef, useState } from "react";
import { useStudy } from "./StudyProvider";
import { QUESTION_REFERENCES } from "@/data/questionReferences";
import type { Question, SummaryQuizProgress } from "@/types/study";

function normalizeQuiz(quiz: SummaryQuizProgress | undefined, questions: Question[]): SummaryQuizProgress {
  const answers: SummaryQuizProgress["answers"] = {};
  for (const question of questions) {
    const answer = quiz?.answers?.[question.id];
    if (answer !== undefined && Number.isInteger(answer) && answer >= 0 && answer < question.options.length) {
      answers[question.id] = answer;
    }
  }
  const position = quiz?.position ?? 0;
  return { position: Number.isInteger(position) && position >= 0 && position < questions.length ? position : 0, answers };
}

export function SummaryQuiz({ slug, questions }: { slug: string; questions: Question[] }) {
  const { state } = useStudy();
  const storageKey = JSON.stringify(["mistoisg-summary", state.profile?.username, slug]);
  return <QuizSession key={storageKey} slug={slug} storageKey={storageKey} questions={questions} />;
}

function QuizSession({ slug, storageKey, questions }: { slug: string; storageKey: string; questions: Question[] }) {
  const { state, dispatch, syncStatus } = useStudy();
  const savedQuiz = state.summaryQuizzes[slug];
  const session = normalizeQuiz(savedQuiz, questions);
  const restoredLegacy = useRef(false);
  const [selection, setSelection] = useState<{ questionId: string; answer: number } | null>(null);

  // Recover exercises left in a tab by the version that preceded account sync.
  useEffect(() => {
    if (savedQuiz || restoredLegacy.current) return;
    try {
      const legacy = normalizeQuiz(JSON.parse(sessionStorage.getItem(storageKey) || "null"), questions);
      if (legacy.position || Object.keys(legacy.answers).length) {
        restoredLegacy.current = true;
        dispatch({ type: "RESTORE_SUMMARY_QUIZ", slug, quiz: legacy });
      }
    } catch { /* Legacy data can be absent or inaccessible. */ }
  }, [savedQuiz, dispatch, questions, slug, storageKey]);
  useEffect(() => {
    if (savedQuiz && restoredLegacy.current && syncStatus === "saved") {
      try { sessionStorage.removeItem(storageKey); } catch { /* Account copy is already saved. */ }
    }
  }, [savedQuiz, storageKey, syncStatus]);

  const q = questions[session.position];
  const choice = selection?.questionId === q.id ? selection.answer : null;
  const given = session.answers[q.id];
  const evaluated = given !== undefined;
  const completed = Object.keys(session.answers).length;
  const correct = questions.filter(item => session.answers[item.id] === item.correctIndex).length;
  const source = QUESTION_REFERENCES[q.id];

  function move(position: number) {
    setSelection(null);
    dispatch({ type: "SET_SUMMARY_QUIZ_POSITION", slug, position });
  }
  return (
    <section aria-label="Çözümlü sorular" className="misto-hero-card p-5 sm:p-7 space-y-4">
      <h2 className="font-serif-editorial text-2xl">Bilgini sına</h2>
      <div aria-live="polite" className="text-sm" style={{ color: "var(--muted)" }}>
        Soru {session.position + 1} / {questions.length} · {completed} yanıtlandı · {correct} doğru
      </div>
      <fieldset key={q.id} className="space-y-2" disabled={evaluated}>
        <legend className="mb-3 font-semibold leading-relaxed">{q.stem}</legend>
        {q.options.map((option, i) => (
          <label key={i} className="misto-card flex items-start gap-3 px-4 py-3 text-sm leading-relaxed cursor-pointer">
            <input type="radio" name={q.id} className="mt-1" checked={(evaluated ? given : choice) === i}
              onChange={() => setSelection({ questionId: q.id, answer: i })} />
            <span>{String.fromCharCode(65 + i)}) {option}</span>
          </label>
        ))}
      </fieldset>
      {evaluated ? (
        <div role="status" className="rounded-lg p-4 space-y-2 text-sm leading-relaxed" style={{ background: "var(--accent-soft)" }}>
          <strong>{given === q.correctIndex ? "Doğru." : "Doğru cevap " + String.fromCharCode(65 + q.correctIndex) + "."} {q.options[q.correctIndex]}</strong>
          <p>{q.explanation}</p>
          {source ? <a className="misto-link-gold" href={source.href} target="_blank" rel="noreferrer">{source.label}</a> : <p style={{ color: "var(--muted)" }}>{q.legalOrClinicalRef}</p>}
        </div>
      ) : (
        <button type="button" className="misto-btn-primary" disabled={choice === null}
          onClick={() => { if (choice !== null) dispatch({ type: "ANSWER_SUMMARY_QUIZ", slug, questionId: q.id, answer: choice }); }}>Yanıtı değerlendir</button>
      )}
      <div className="flex flex-wrap gap-3 items-center">
        <button className="misto-btn-secondary" disabled={session.position === 0} onClick={() => move(session.position - 1)}>Önceki soru</button>
        <button className="misto-btn-secondary" disabled={session.position === questions.length - 1} onClick={() => move(session.position + 1)}>Sonraki soru</button>
        {session.position === questions.length - 1 && completed < questions.length && <button className="misto-link-gold" onClick={() => move(questions.findIndex(item => session.answers[item.id] === undefined))}>İlk boş soruya dön</button>}
      </div>
      {completed === questions.length && <div className="pt-3 space-y-2 border-t" style={{ borderColor: "var(--line)" }}>
        <p className="font-semibold">Çalışma tamamlandı. {questions.length} soruda {correct} doğru yanıt.</p>
        {correct < questions.length && <button className="misto-link-gold mr-4" onClick={() => move(questions.findIndex(item => session.answers[item.id] !== item.correctIndex))}>İlk yanlışımı incele</button>}
        <button className="misto-btn-secondary" onClick={() => { setSelection(null); dispatch({ type: "RESET_SUMMARY_QUIZ", slug }); }}>Yeniden çöz</button>
      </div>}
    </section>
  );
}
