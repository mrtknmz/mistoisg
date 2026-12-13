import crypto from "crypto";
import { BlobNotFoundError, BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { cookies } from "next/headers";
import type { UserProfile, UserProgressState } from "@/types/study";

export const SESSION_COOKIE_NAME = "mistoisg_session";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days

export interface StoredUserRecord {
  usernameKey: string;
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface StoredProgressRecord {
  updatedAt: string;
  state: UserProgressState;
  writers?: Record<string, number>;
}

export interface SessionPayload {
  u: string; // canonical usernameKey
  d: string; // display username
  exp: number; // unix ms
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET || process.env.BLOB_READ_WRITE_TOKEN;
  if (!secret) {
    throw new Error("AUTH_SECRET environment variable is not configured.");
  }
  return secret;
}

export function normalizeUsername(raw: string): {
  ok: true;
  username: string;
  usernameKey: string;
} | {
  ok: false;
  error: string;
} {
  const trimmed = raw.trim();
  if (trimmed.length < 3 || trimmed.length > 24) {
    return { ok: false, error: "Kullanıcı adı 3 ile 24 karakter arasında olmalıdır." };
  }
  if (!/^[a-zA-Z0-9çğıöşüÇĞİÖŞÜ._-]+$/.test(trimmed)) {
    return {
      ok: false,
      error: "Kullanıcı adı yalnızca harf, rakam, nokta (.), alt çizgi (_) veya tire (-) içerebilir.",
    };
  }
  const key = trimmed
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9._-]/g, "");

  if (key.length < 3) {
    return { ok: false, error: "Geçerli bir kullanıcı adı girin." };
  }
  return { ok: true, username: trimmed, usernameKey: key };
}

export function validatePassword(raw: string): { ok: true; password: string } | { ok: false; error: string } {
  if (typeof raw !== "string" || raw.length < 4) {
    return { ok: false, error: "Şifre en az 4 karakter olmalıdır." };
  }
  if (raw.length > 128) {
    return { ok: false, error: "Şifre en fazla 128 karakter olabilir." };
  }
  return { ok: true, password: raw };
}

export function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, s, 64).toString("hex");
  return { salt: s, hash };
}

export function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function buildUserProfile(username: string): UserProfile {
  return {
    username,
    name: username,
    title: "İşyeri Hekimi Adayı · Aralık 2026",
  };
}

export function buildInitialProgress(profile: UserProfile): UserProgressState {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return {
    profile,
    readTopicIds: [],
    readSummarySlugs: [],
    summaryQuizzes: {},
    xpAwardedTopicIds: [],
    topicMastery: {},
    bookmarks: [],
    notes: [],
    attempts: [],
    cardSRS: {},
    mockResults: [],
    lastTopicId: "M01-T01",
    xp: 0,
    todayXp: 0,
    todayMinutes: 0,
    streakDays: 1,
    lastActiveDate: today,
    completedPathNodes: [],
    preferences: {
      dailyMinutes: 90,
      dailyXpGoal: 120,
      preferredTime: "20:00",
      examDate: "2026-12-13",
      suggestShorterForNew: true,
      readerFontSize: "normal",
      readerLineHeight: "relaxed",
    },
  };
}

function signTokenPayload(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(usernameKey: string, displayUsername: string): string {
  const payload: SessionPayload = {
    u: usernameKey,
    d: displayUsername,
    exp: Date.now() + SESSION_MAX_AGE_SEC * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signTokenPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = signTokenPayload(encoded);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed || typeof parsed.u !== "string" || typeof parsed.d !== "string" || typeof parsed.exp !== "number") {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  };
}

function userBlobPath(usernameKey: string): string {
  return `users/${usernameKey}.json`;
}

function progressBlobPath(usernameKey: string): string {
  return `progress/${usernameKey}.json`;
}

async function readPrivateJson<T>(pathname: string): Promise<{ value: T; etag: string } | null> {
  try {
    const res = await get(pathname, { access: "private", useCache: false });
    if (!res) return null;
    if (res.statusCode !== 200 || !res.stream) throw new Error("Blob content unavailable");
    const text = await new Response(res.stream).text();
    return { value: JSON.parse(text) as T, etag: res.blob.etag };
  } catch (error) {
    if (error instanceof BlobNotFoundError) return null;
    throw error;
  }
}

export async function getUserRecord(usernameKey: string): Promise<StoredUserRecord | null> {
  return (await readPrivateJson<StoredUserRecord>(userBlobPath(usernameKey)))?.value ?? null;
}

export async function createUserRecord(record: StoredUserRecord): Promise<void> {
  await put(userBlobPath(record.usernameKey), JSON.stringify(record), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: false,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}

export async function getUserProgress(usernameKey: string): Promise<StoredProgressRecord | null> {
  return (await readPrivateJson<StoredProgressRecord>(progressBlobPath(usernameKey)))?.value ?? null;
}

export class ProgressConflictError extends Error {}

export async function updateUserProgress(
  usernameKey: string,
  update: (current: StoredProgressRecord | null) => StoredProgressRecord
): Promise<StoredProgressRecord> {
  const pathname = progressBlobPath(usernameKey);
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await readPrivateJson<StoredProgressRecord>(pathname);
    const record = update(current?.value ?? null);
    if (record === current?.value) return record;

    try {
      await put(pathname, JSON.stringify(record), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: Boolean(current),
        ifMatch: current?.etag,
        contentType: "application/json",
        cacheControlMaxAge: 0,
      });
      return record;
    } catch (error) {
      const createdConcurrently = !current && error instanceof Error && /already exists/i.test(error.message);
      if (!(error instanceof BlobPreconditionFailedError) && !createdConcurrently) throw error;
    }
  }
  throw new ProgressConflictError("Progress changed during save");
}
