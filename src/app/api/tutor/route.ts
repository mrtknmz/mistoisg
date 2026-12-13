import { NextResponse } from "next/server";
import { generateTutorReply, TOPIC_BY_ID } from "@/data";
import { askGeminiTutor } from "@/lib/gemini-tutor";
import { getSessionFromCookies } from "@/lib/server-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 45;

export async function POST(request: Request) {
  if (!await getSessionFromCookies()) {
    return NextResponse.json({ error: "Oturum açman gerekiyor." }, { status: 401 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return NextResponse.json({ error: "Soru biçimi geçersiz." }, { status: 415 });
  }

  const body = await request.text();
  if (body.length > 8000) {
    return NextResponse.json({ error: "Soru çok uzun." }, { status: 413 });
  }

  let input: Record<string, unknown>;
  try {
    input = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Soru biçimi geçersiz." }, { status: 400 });
  }
  const question = typeof input?.question === "string" ? input.question.trim() : "";
  const topicId = typeof input?.topicId === "string" ? input.topicId : "";
  if (!question || question.length > 1200 || !Object.hasOwn(TOPIC_BY_ID, topicId)) {
    return NextResponse.json({ error: "Geçerli bir ders seç ve sorunu yaz." }, { status: 400 });
  }

  const previousQuestion = typeof input.previousQuestion === "string" ? input.previousQuestion.slice(0, 1200) : "";
  const turnIndex = typeof input.turnIndex === "number" && Number.isSafeInteger(input.turnIndex) ? input.turnIndex : 0;
  const key = process.env.GEMINI_API_KEY;
  const answer = key
    ? await askGeminiTutor(key, question, topicId, previousQuestion, request.signal).catch(() => null)
    : null;

  const studyReply = generateTutorReply(question, topicId, turnIndex);
  return NextResponse.json(answer
    ? { ...answer, suggestedPrompts: studyReply.suggestedPrompts, source: "gemini-4-live" }
    : { ...studyReply, source: "lesson" },
  { headers: { "Cache-Control": "no-store" } });
}
