import { NextResponse } from "next/server";
import {
  buildUserProfile,
  getSessionFromCookies,
  ProgressConflictError,
  updateUserProgress,
} from "@/lib/server-auth";
import { applyProgressBatch, PROGRESS_BATCH_SIZE, type ProgressBatch } from "@/lib/progress-sync";
import { normalizeProgressState } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PAYLOAD_BYTES = 2 * 1024 * 1024;

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isId(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9_.-]{1,160}$/i.test(value) && !Object.hasOwn(Object.prototype, value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isSnapshot(value: unknown): value is { readTopicIds: string[] } {
  return isObject(value) && Array.isArray(value.readTopicIds) && value.readTopicIds.every(isId);
}

function isAction(action: unknown): boolean {
  if (!isObject(action)) return false;
  switch (action.type) {
    case "SET_LAST_TOPIC":
      return isId(action.topicId);
    case "TOGGLE_READ_TOPIC":
    case "TOGGLE_BOOKMARK":
      return isId(action.topicId) && typeof action.value === "boolean";
    case "TOGGLE_READ_SUMMARY":
      return isId(action.slug) && typeof action.value === "boolean";
    case "SET_MASTERY":
      return isId(action.topicId) && ["learning", "review", "ready"].includes(String(action.mastery));
    case "SAVE_NOTE":
      return isId(action.topicId) && typeof action.content === "string";
    case "DELETE_NOTE":
      return isId(action.noteId) && (action.topicId === undefined || isId(action.topicId));
    case "RECORD_ATTEMPT":
      return isId(action.questionId) && isId(action.chapterId) && isId(action.topicId) &&
        isCount(action.selectedIndex) && isCount(action.correctIndex) &&
        ["none", "low", "high", "certain"].includes(String(action.confidence)) &&
        ["study", "exam", "path"].includes(String(action.source)) &&
        (action.skipRewards === undefined || typeof action.skipRewards === "boolean");
    case "REVIEW_CARD":
      return isId(action.cardId) && (action.quality === 1 || action.quality === 3 || action.quality === 5);
    case "TOGGLE_STAR_CARD":
      return isId(action.cardId) && typeof action.value === "boolean";
    case "SET_SUMMARY_QUIZ_POSITION":
      return isId(action.slug) && isCount(action.position);
    case "ANSWER_SUMMARY_QUIZ":
      return isId(action.slug) && isId(action.questionId) && isCount(action.answer);
    case "RESET_SUMMARY_QUIZ":
      return isId(action.slug);
    case "RESTORE_SUMMARY_QUIZ":
      return isId(action.slug) && isObject(action.quiz) && isCount(action.quiz.position) &&
        isObject(action.quiz.answers) && Object.entries(action.quiz.answers).every(([id, answer]) => isId(id) && isCount(answer));
    case "SAVE_MOCK_RESULT":
      return isObject(action.result) && isId(action.result.id) &&
        isCount(action.result.durationSeconds) && typeof action.result.passed === "boolean";
    case "COMPLETE_PATH_NODE":
      return isId(action.nodeId) && isCount(action.xpGain);
    case "UPDATE_PREFERENCES":
      return isObject(action.patch);
    case "ADD_STUDY_MINUTES":
      return isCount(action.minutes);
    case "IMPORT_STATE":
      return isSnapshot(action.state);
    case "RESET_PROGRESS":
      return true;
    default:
      return false;
  }
}

function isBatch(value: unknown): value is ProgressBatch {
  return isObject(value) && typeof value.username === "string" &&
    typeof value.writer === "string" && /^[0-9a-f-]{36}$/.test(value.writer) &&
    isCount(value.first) && value.first > 0 && value.first < Number.MAX_SAFE_INTEGER - PROGRESS_BATCH_SIZE &&
    Array.isArray(value.changes) && value.changes.length > 0 && value.changes.length <= PROGRESS_BATCH_SIZE &&
    value.changes.every(change => isObject(change) && typeof change.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(change.date) && typeof change.timestamp === "string" &&
      Number.isFinite(Date.parse(change.timestamp)) && isAction(change.action));
}

async function handleSaveProgress(req: Request) {
  try {
    const session = await getSessionFromCookies();
    if (!session) {
      return NextResponse.json({ ok: false, error: "Oturum gerekli." }, { status: 401 });
    }

    const raw = await req.text();
    if (!raw || Buffer.byteLength(raw) > MAX_PAYLOAD_BYTES) {
      return NextResponse.json({ ok: false, error: "Geçersiz veri boyutu." }, { status: 400 });
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json({ ok: false, error: "Geçersiz JSON verisi." }, { status: 400 });
    }

    const profile = buildUserProfile(session.d);
    if (isBatch(parsed)) {
      if (parsed.username !== profile.username) {
        return NextResponse.json({ ok: false, error: "Oturum hesabı değişti." }, { status: 409 });
      }
      const last = parsed.first + parsed.changes.length - 1;
      const saved = await updateUserProgress(session.u, current => {
        const acknowledged = current?.writers?.[parsed.writer] ?? 0;
        if (current && acknowledged >= last) return current;
        if (parsed.first > acknowledged + 1) throw new ProgressConflictError("Missing earlier changes");

        const skip = Math.max(0, acknowledged - parsed.first + 1);
        const changes = parsed.changes.slice(skip);
        const initial = normalizeProgressState(current?.state, profile, changes[0].date);
        const state = applyProgressBatch(initial, { ...parsed, first: parsed.first + skip, changes });
        return {
          updatedAt: new Date().toISOString(),
          state,
          writers: { ...current?.writers, [parsed.writer]: last },
        };
      });
      return NextResponse.json({
        ok: true,
        progress: saved.state,
        updatedAt: saved.updatedAt,
        acknowledged: saved.writers?.[parsed.writer] ?? last,
      });
    }

    // Old tabs can finish saving only until this account starts the new sync protocol.
    const incoming = isObject(parsed) && "state" in parsed ? parsed.state : parsed;
    if (!isSnapshot(incoming)) {
      return NextResponse.json({ ok: false, error: "Geçersiz ilerleme verisi." }, { status: 400 });
    }
    const legacyProfile = (incoming as Record<string, unknown>).profile;
    if (!isObject(legacyProfile) || legacyProfile.username !== profile.username) {
      return NextResponse.json({ ok: false, error: "Oturum hesabı değişti." }, { status: 409 });
    }
    const saved = await updateUserProgress(session.u, current => {
      if (current?.writers) throw new ProgressConflictError("Legacy progress snapshot");
      return { updatedAt: new Date().toISOString(), state: normalizeProgressState(incoming, profile) };
    });
    return NextResponse.json({ ok: true, updatedAt: saved.updatedAt });
  } catch (err) {
    if (err instanceof ProgressConflictError) {
      return NextResponse.json({ ok: false, error: "İlerleme kaydı çakıştı." }, { status: 409 });
    }
    console.error("[api/progress] save error:", err);
    return NextResponse.json(
      { ok: false, error: "İlerleme hesaba kaydedilemedi." },
      { status: 503 }
    );
  }
}

export async function PUT(req: Request) {
  return handleSaveProgress(req);
}

export async function POST(req: Request) {
  return handleSaveProgress(req);
}
