import { NextResponse } from "next/server";
import {
  buildInitialProgress,
  buildUserProfile,
  createSessionToken,
  createUserRecord,
  getSessionCookieOptions,
  getUserProgress,
  getUserRecord,
  hashPassword,
  normalizeUsername,
  validatePassword,
} from "@/lib/server-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const uCheck = normalizeUsername(typeof body?.username === "string" ? body.username : "");
    if (!uCheck.ok) {
      return NextResponse.json({ ok: false, error: uCheck.error }, { status: 400 });
    }
    const pCheck = validatePassword(typeof body?.password === "string" ? body.password : "");
    if (!pCheck.ok) {
      return NextResponse.json({ ok: false, error: pCheck.error }, { status: 400 });
    }

    const existing = await getUserRecord(uCheck.usernameKey);
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Bu kullanıcı adı zaten alınmış. Farklı bir kullanıcı adı seçin veya giriş yapın." },
        { status: 409 }
      );
    }

    const { salt, hash } = hashPassword(pCheck.password);
    try {
      await createUserRecord({
        usernameKey: uCheck.usernameKey,
        username: uCheck.username,
        salt,
        passwordHash: hash,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      if (msg.includes("already exists") || msg.includes("exist")) {
        return NextResponse.json(
          { ok: false, error: "Bu kullanıcı adı zaten alınmış. Farklı bir kullanıcı adı seçin veya giriş yapın." },
          { status: 409 }
        );
      }
      throw err;
    }

    const profile = buildUserProfile(uCheck.username);
    const stored = await getUserProgress(uCheck.usernameKey);

    const token = createSessionToken(uCheck.usernameKey, uCheck.username);
    const res = NextResponse.json({
      ok: true,
      profile,
      progress: stored ? { ...stored.state, profile } : buildInitialProgress(profile),
      updatedAt: stored?.updatedAt ?? null,
    });
    res.cookies.set({ ...getSessionCookieOptions(), value: token });
    return res;
  } catch (err) {
    console.error("[api/auth/register] error:", err);
    return NextResponse.json(
      { ok: false, error: "Kayıt sırasında bir sunucu hatası oluştu. Lütfen tekrar deneyin." },
      { status: 500 }
    );
  }
}
