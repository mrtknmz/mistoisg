import { NextResponse } from "next/server";
import {
  buildInitialProgress,
  buildUserProfile,
  getSessionFromCookies,
  getUserProgress,
} from "@/lib/server-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getSessionFromCookies();
    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const profile = buildUserProfile(session.d);
    const stored = await getUserProgress(session.u);
    const progress = stored?.state ? { ...stored.state, profile } : buildInitialProgress(profile);

    return NextResponse.json(
      {
        authenticated: true,
        profile,
        progress,
        updatedAt: stored?.updatedAt ?? null,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/auth/me] error:", err);
    return NextResponse.json(
      { error: "Hesap ilerlemesi şu anda alınamıyor." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
