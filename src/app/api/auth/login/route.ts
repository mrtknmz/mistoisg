import { NextResponse } from "next/server";
import {
  buildInitialProgress,
  buildUserProfile,
  createSessionToken,
  getSessionCookieOptions,
  getUserProgress,
  getUserRecord,
  normalizeUsername,
  validatePassword,
  verifyPassword,
} from "@/lib/server-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const uCheck = normalizeUsername(typeof body?.username === "string" ? body.username : "");
    if (!uCheck.ok) {
      return NextResponse.json({ ok: false, error: "Kullanıcı adı veya şifre hatalı." }, { status: 401 });
    }
    const pCheck = validatePassword(typeof body?.password === "string" ? body.password : "");
    if (!pCheck.ok) {
      return NextResponse.json({ ok: false, error: "Kullanıcı adı veya şifre hatalı." }, { status: 401 });
    }

    const user = await getUserRecord(uCheck.usernameKey);
    if (!user || !verifyPassword(pCheck.password, user.salt, user.passwordHash)) {
      return NextResponse.json({ ok: false, error: "Kullanıcı adı veya şifre hatalı." }, { status: 401 });
    }

    const profile = buildUserProfile(user.username);
    const stored = await getUserProgress(user.usernameKey);

    const token = createSessionToken(user.usernameKey, user.username);
    const res = NextResponse.json({
      ok: true,
      profile,
      progress: stored ? { ...stored.state, profile } : buildInitialProgress(profile),
      updatedAt: stored?.updatedAt ?? null,
    });
    res.cookies.set({ ...getSessionCookieOptions(), value: token });
    return res;
  } catch (err) {
    console.error("[api/auth/login] error:", err);
    return NextResponse.json(
      { ok: false, error: "Giriş sırasında bir sunucu hatası oluştu. Lütfen tekrar deneyin." },
      { status: 500 }
    );
  }
}
