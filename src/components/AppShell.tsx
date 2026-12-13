"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  BookMarked,
  Calendar,
  ClipboardCheck,
  CloudUpload,
  Columns2,
  Compass,
  FileSpreadsheet,
  FileText,
  Flame,
  Home,
  Layers,
  LogOut,
  Menu,
  MessageCircle,
  NotebookPen,
  PenLine,
  Search,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import { BrandMascot } from "./BrandMascot";
import { SearchDialog } from "./SearchDialog";
import { QuickRefDialog } from "./QuickRefDialog";
import { ThemeChoice, useStudy } from "./StudyProvider";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  matchPrefix?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/today", label: "Bugün", icon: Calendar },
  { href: "/ozet-calisma", label: "Özet Çalışma", icon: BookMarked, matchPrefix: true },
  { href: "/path", label: "Öğrenme Yolu", icon: Compass },
  { href: "/curriculum", label: "Ders", icon: BookOpen, matchPrefix: true },
  { href: "/practice", label: "Alıştırmalar", icon: PenLine, matchPrefix: true },
  { href: "/exam", label: "Deneme Sınavı", icon: ClipboardCheck, matchPrefix: true },
  { href: "/tutor", label: "Hekim Asistanı", icon: MessageCircle },
  { href: "/errors", label: "Yanıtlar", icon: FileText, matchPrefix: true },
  { href: "/compare", label: "Karşılaştırmalar", icon: Columns2 },
  { href: "/cards", label: "Sayısal Kartlar", icon: Layers },
  { href: "/notes", label: "Notlarım", icon: NotebookPen },
];

const ACCOUNT_ITEMS: NavItem[] = [
  { href: "/progress", label: "İlerleme", icon: BarChart3 },
  { href: "/settings", label: "Ayarlar", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, hydrated, sessionError, syncStatus, syncProgress, logout, theme, setTheme } = useStudy();
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickRefOpen, setQuickRefOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const mobileNavRef = useRef<HTMLDialogElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLButtonElement>(null);

  const isLoginPage = pathname === "/login";

  // Global Cmd+K / Ctrl+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileNavOpen(false);
        setAccountOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    const drawer = mobileNavRef.current;
    if (!drawer) return;
    if (!mobileNavOpen) {
      if (drawer.open) drawer.close();
      return;
    }

    const desktop = window.matchMedia("(min-width: 48rem)");
    if (desktop.matches) {
      setMobileNavOpen(false);
      return;
    }
    if (!drawer.open) drawer.showModal();
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileNavOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!accountOpen) return;

    const dismissOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !accountMenuRef.current?.contains(event.target)) {
        setAccountOpen(false);
      }
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountOpen(false);
        accountButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [accountOpen]);

  // Redirect unauthenticated users to /login (exact Deutscher Kater flow)
  useEffect(() => {
    if (!hydrated) return;
    if (!state.profile && !isLoginPage) {
      router.replace("/login");
    }
  }, [hydrated, state.profile, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!hydrated || !state.profile) {
    return (
      <div
        className="min-h-dvh flex items-center justify-center"
        style={{ background: "var(--bg)", color: "var(--muted)" }}
      >
        {sessionError ? (
          <div className="space-y-3 text-center">
            <p role="alert">Hesap bilgileri yüklenemedi.</p>
            <button type="button" className="misto-btn-secondary" onClick={() => window.location.reload()}>Tekrar dene</button>
          </div>
        ) : <div className="text-sm font-serif-editorial">MistoISG yükleniyor…</div>}
      </div>
    );
  }

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.href === "/curriculum" && pathname.startsWith("/learn")) return true;
    if (item.href === "/practice" && pathname.startsWith("/study")) return true;
    if (item.matchPrefix) return pathname.startsWith(item.href);
    return pathname === item.href;
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError(false);
    if (await logout()) {
      setAccountOpen(false);
      router.replace("/login");
    } else {
      setLogoutError(true);
    }
    setLoggingOut(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-5 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
        <Link
          href="/"
          className="block rounded-xl focus-visible:outline-2"
          aria-label="MistoISG Ana Sayfa"
          onClick={() => setMobileNavOpen(false)}
        >
          <BrandMascot size="md" />
        </Link>
      </div>

      <nav
        aria-label="Ana menü"
        className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[0.9rem]"
              style={{
                background: active ? "var(--accent-soft)" : "transparent",
                color: active ? "var(--text)" : "var(--muted)",
                fontWeight: active ? 600 : 400,
                borderLeft: active
                  ? "2px solid var(--accent-gold)"
                  : "2px solid transparent",
              }}
            >
              <Icon size={17} aria-hidden={true} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-dvh flex" style={{ background: "var(--bg)" }}>
      <a href="#main-content" className="skip-link visually-hidden">
        İçeriğe atla
      </a>

      {/* Desktop Left Sidebar */}
      <aside
        className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 border-r z-30"
        style={{
          width: "var(--sidebar-width)",
          background: "var(--side)",
          borderColor: "var(--line)",
        }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <dialog
        id="misto-mobile-menu"
        ref={mobileNavRef}
        aria-label="Mobil menü"
        className="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-black/[0.65] md:hidden"
        onClose={() => setMobileNavOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMobileNavOpen(false);
        }}
      >
        <div
          className="w-[248px] max-w-[82vw] h-full border-r relative"
          style={{ background: "var(--side)", borderColor: "var(--line)" }}
        >
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Menüyü kapat"
            className="absolute top-3 right-3 p-2 rounded-lg cursor-pointer"
            style={{ color: "var(--muted)" }}
          >
            <X size={18} aria-hidden="true" />
          </button>
          {sidebarContent}
        </div>
      </dialog>

      {/* Main Column */}
      <div
        className="flex-1 flex flex-col min-w-0 md:pl-[216px]"
        style={{ background: "var(--bg)" }}
      >
        {/* Top Utility Bar (exact Deutscher Kater rhythm) */}
        <header
          className="sticky top-0 z-40 border-b backdrop-blur-sm"
          style={{
            background: "color-mix(in srgb, var(--bg) 92%, transparent)",
            borderColor: "var(--line)",
          }}
        >
          <div
            className="mx-auto flex items-center justify-between gap-2.5 px-4 sm:px-7 py-3"
            style={{ maxWidth: "var(--study-width)" }}
          >
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Menüyü aç"
                aria-haspopup="dialog"
                aria-expanded={mobileNavOpen}
                aria-controls="misto-mobile-menu"
                className="md:hidden p-2 rounded-lg border cursor-pointer"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--panel)",
                  color: "var(--text)",
                }}
              >
                <Menu size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-[10px] border text-sm cursor-pointer"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--panel)",
                  color: "var(--muted)",
                }}
                aria-label="Müfredatta ve sorularda ara"
              >
                <Search size={15} aria-hidden="true" />
                <span className="hidden sm:inline">Ara</span>
                <kbd
                  className="hidden sm:inline-block text-[11px] font-mono-tabular px-1.5 py-0.5 rounded border"
                  style={{
                    borderColor: "var(--line)",
                    color: "var(--subtle)",
                  }}
                >
                  ⌘K
                </kbd>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/path"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border text-xs font-mono-tabular"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--panel)",
                  color: "var(--accent-gold)",
                }}
                title="Günlük seri ve toplam XP"
              >
                <Flame size={14} aria-hidden="true" />
                <span>{state.streakDays} gün</span>
                <span style={{ color: "var(--line-strong)" }}>·</span>
                <span>{state.xp} XP</span>
              </Link>

              <button
                type="button"
                onClick={() => setQuickRefOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-[10px] border text-xs font-medium cursor-pointer"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--panel)",
                  color: "var(--text)",
                }}
                aria-label="Hızlı mevzuat ve sınır değer tablosunu aç"
                title="Hızlı Mevzuat & Sınır Değer Tablosu"
              >
                <FileSpreadsheet size={16} aria-hidden="true" style={{ color: "var(--accent-gold)" }} />
                <span className="hidden sm:inline">Hızlı Tablo</span>
              </button>

              <label htmlFor="misto-theme-select" className="visually-hidden">
                Tema seçimi
              </label>
              <select
                id="misto-theme-select"
                value={theme}
                onChange={(e) => setTheme(e.target.value as ThemeChoice)}
                className="px-2.5 py-2 rounded-[10px] border text-xs font-medium cursor-pointer"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--panel)",
                  color: "var(--text)",
                }}
              >
                <option value="dark">Koyu</option>
                <option value="light">Açık</option>
                <option value="system">Sistem</option>
              </select>

              <div
                ref={accountMenuRef}
                className="relative shrink-0"
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setAccountOpen(false);
                  }
                }}
              >
                <button
                  ref={accountButtonRef}
                  type="button"
                  aria-label={syncStatus === "error" ? "Hesap menüsü, ilerleme kaydedilemedi" : "Hesap menüsü"}
                  aria-expanded={accountOpen}
                  aria-controls="misto-account-panel"
                  onClick={() => setAccountOpen((open) => !open)}
                  className="relative grid size-9 place-items-center rounded-full border cursor-pointer hover:bg-[var(--raised)]"
                  style={{
                    borderColor: "var(--line)",
                    backgroundColor: accountOpen ? "var(--accent-soft)" : undefined,
                    color: "var(--text)",
                  }}
                >
                  <UserRound size={18} aria-hidden="true" />
                  {syncStatus === "error" && <span aria-hidden="true" className="absolute right-0 top-0 size-2.5 rounded-full bg-[var(--danger)]" />}
                </button>

                <div
                  id="misto-account-panel"
                  hidden={!accountOpen}
                  className="misto-card absolute right-0 top-full mt-2 w-56 max-w-[calc(100vw-2rem)] p-1.5 shadow-lg"
                >
                  <div className="mb-1 border-b border-[var(--line)] px-2.5 py-2">
                    <p className="break-words text-sm font-semibold">{state.profile.username}</p>
                    {syncStatus === "saving" && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--accent-gold)]">
                        <CloudUpload size={12} aria-hidden="true" />
                        İlerleme kaydediliyor…
                      </p>
                    )}
                    {syncStatus === "error" && <div className="mt-1 space-y-1 text-xs text-[var(--danger)]">
                      <p role="alert">İlerleme kaydedilemedi.</p>
                      <button type="button" className="misto-link-gold" onClick={() => void syncProgress()}>Kaydı tekrar dene</button>
                    </div>}
                    {logoutError && syncStatus !== "error" && <p role="alert" className="mt-1 text-xs text-[var(--danger)]">Çıkış yapılamadı. Tekrar dene.</p>}
                  </div>

                  {ACCOUNT_ITEMS.map(({ href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={() => setAccountOpen(false)}
                      className="flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm hover:bg-[var(--raised)] aria-[current=page]:bg-[var(--accent-soft)]"
                    >
                      <Icon size={16} aria-hidden={true} />
                      {label}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 text-sm cursor-pointer hover:bg-[var(--raised)]"
                  >
                    <LogOut size={16} aria-hidden="true" />
                    {loggingOut ? "Oturum kapatılıyor…" : "Oturumu kapat"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main
          id="main-content"
          className="flex-1 w-full mx-auto px-4 sm:px-7 py-6 sm:py-8"
          style={{ maxWidth: "var(--study-width)" }}
        >
          {children}
        </main>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <QuickRefDialog open={quickRefOpen} onClose={() => setQuickRefOpen(false)} />
    </div>
  );
}
