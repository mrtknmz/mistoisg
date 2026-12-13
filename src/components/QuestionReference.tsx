import Link from "next/link";
import { QUESTION_REFERENCES } from "@/data/questionReferences";
import type { Question } from "@/types/study";

export function QuestionReference({ question }: { question: Question }) {
  const source = QUESTION_REFERENCES[question.id];
  return (
    <div className="mt-2 space-y-1 text-xs" style={{ color: "var(--muted)" }}>
      <p>{question.legalOrClinicalRef}</p>
      {source ? (
        <a className="misto-link-gold" href={source.href} target="_blank" rel="noreferrer">
          {source.label}
        </a>
      ) : (
        <Link className="misto-link-gold" href={`/learn/${question.topicId}#ders-kaynaklari`}>
          Ders kaynaklarını aç
        </Link>
      )}
    </div>
  );
}
