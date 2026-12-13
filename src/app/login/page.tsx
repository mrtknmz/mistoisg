"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { BrandMascot } from "@/components/BrandMascot";
import { useStudy } from "@/components/StudyProvider";
import type { UserProfile, UserProgressState } from "@/types/study";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const { state, hydrated, hydrateFromAuth } = useStudy();
  const [mode, setMode] = useState<AuthMode>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && state.profile) {
      router.replace("/");
    }
  }, [hydrated, state.profile, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);

    const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        profile?: UserProfile;
        progress?: Partial<UserProgressState>;
      };

      if (!res.ok || !data.ok || !data.profile) {
        setError(data.error || "İşlem tamamlanamadı. Lütfen bilgilerinizi kontrol edin.");
        setSubmitting(false);
        return;
      }

      hydrateFromAuth(data.profile, data.progress);
      router.replace("/");
    } catch {
      setError("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-dvh grid grid-cols-1 md:grid-cols-2 relative overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--text)" }}
    >
      {/* Left Flowing Silk Ribbon Visual */}
      <div
        className="hidden md:flex items-center justify-center relative overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 560 900"
          preserveAspectRatio="none"
          className="w-full h-full max-w-[540px]"
          aria-hidden="true"
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const x = 110 + i * 16;
            const c1 = x + 95;
            const c2 = x - 75;
            return (
              <path
                key={`s-${i}`}
                d={`M ${x - 30} -20 C ${c1} 260, ${c2} 580, ${x + 40} 920`}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.14 + i * 0.04}
                strokeWidth={1.6}
              />
            );
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const x = 238 + i * 14;
            const c1 = x + 100;
            const c2 = x - 70;
            return (
              <path
                key={`r-${i}`}
                d={`M ${x - 20} -20 C ${c1} 270, ${c2} 590, ${x + 45} 920`}
                fill="none"
                stroke="#b83227"
                strokeOpacity={0.28 + i * 0.07}
                strokeWidth={1.8}
              />
            );
          })}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 350 + i * 14;
            const c1 = x + 105;
            const c2 = x - 65;
            return (
              <path
                key={`g-${i}`}
                d={`M ${x - 20} -20 C ${c1} 280, ${c2} 600, ${x + 35} 920`}
                fill="none"
                stroke="#d6ac74"
                strokeOpacity={0.3 + i * 0.07}
                strokeWidth={1.8}
              />
            );
          })}
        </svg>
      </div>

      {/* Right Sign-In / Register Column */}
      <main className="flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[360px]">
          <div className="mb-8">
            <BrandMascot size="lg" showSub />
          </div>

          <h1 className="visually-hidden">
            {mode === "register" ? "Hesap Oluştur" : "Oturum Aç"}
          </h1>

          {/* Mode Tabs: Giriş Yap / Kayıt Ol */}
          <div
            role="tablist"
            aria-label="Hesap işlemi seçin"
            className="grid grid-cols-2 p-1 rounded-xl border mb-7"
            style={{ background: "var(--panel)", borderColor: "var(--line)" }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              data-testid="tab-login"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className="py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer"
              style={{
                background: mode === "login" ? "var(--accent-soft)" : "transparent",
                color: mode === "login" ? "var(--accent-gold)" : "var(--muted)",
              }}
            >
              Giriş Yap
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              data-testid="tab-register"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className="py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer"
              style={{
                background: mode === "register" ? "var(--accent-soft)" : "transparent",
                color: mode === "register" ? "var(--accent-gold)" : "var(--muted)",
              }}
            >
              Kayıt Ol
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate={false}>
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium mb-2"
                style={{ color: "var(--text)" }}
              >
                Kullanıcı adı
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                minLength={3}
                maxLength={24}
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="kullanici_adi"
                className="w-full bg-transparent border-0 border-b px-1 py-2.5 text-[0.95rem] focus:outline-none"
                style={{
                  borderColor: "var(--line-strong)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium"
                  style={{ color: "var(--text)" }}
                >
                  Şifre
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs cursor-pointer hover:opacity-80"
                  style={{ color: "var(--muted)" }}
                >
                  {showPassword ? (
                    <>
                      <EyeOff size={13} aria-hidden="true" />
                      <span>Gizle</span>
                    </>
                  ) : (
                    <>
                      <Eye size={13} aria-hidden="true" />
                      <span>Şifreyi göster</span>
                    </>
                  )}
                </button>
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                enterKeyHint="done"
                minLength={4}
                maxLength={128}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="En az 4 karakter"
                className="w-full bg-transparent border-0 border-b px-1 py-2.5 text-[0.95rem] focus:outline-none"
                style={{
                  borderColor: "var(--line-strong)",
                  color: "var(--text)",
                }}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="text-xs px-3 py-2 rounded-lg border"
                style={{
                  background: "var(--danger-soft)",
                  borderColor: "var(--danger)",
                  color: "var(--danger)",
                }}
              >
                {error}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                data-testid="auth-submit-btn"
                className="misto-btn-primary w-full justify-center"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>{mode === "register" ? "Hesap oluşturuluyor…" : "Giriş yapılıyor…"}</span>
                  </>
                ) : (
                  <>
                    <span>{mode === "register" ? "Kayıt Ol ve Başla" : "Giriş Yap"}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div
            className="mt-9 pt-5 border-t text-xs space-y-1.5"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            <div>
              <strong style={{ color: "var(--text)" }}>Hedef Sınav:</strong> Gazi
              Üniversitesi İSG-2 · 13 Aralık 2026
            </div>
            <div>
              Yalnızca kullanıcı adı ve şifre yeterlidir. Ders, soru, not ve deneme
              ilerlemeniz bulutta otomatik saklanır; dilediğiniz cihazdan aynı bilgilerle
              kaldığınız yerden devam edebilirsiniz.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
