"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { UserProfile, UserProgressState } from "@/types/study";
import { createInitialState, getTodayISO, normalizeProgressState, type StudyAction } from "@/lib/storage";
import { applyProgressBatch, prepareProgressAction, PROGRESS_BATCH_SIZE, type ProgressBatch } from "@/lib/progress-sync";

export type ThemeChoice = "system" | "dark" | "light";
export type CloudSyncStatus = "idle" | "saving" | "saved" | "error";

interface StudyContextValue {
  state: UserProgressState;
  hydrated: boolean;
  sessionError: boolean;
  syncStatus: CloudSyncStatus;
  dispatch: React.Dispatch<StudyAction>;
  hydrateFromAuth: (profile: UserProfile, progress?: Partial<UserProgressState> | null) => void;
  syncProgress: () => Promise<boolean>;
  logout: () => Promise<boolean>;
  theme: ThemeChoice;
  setTheme: (choice: ThemeChoice) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

function applyColorSchemeMeta(choice: ThemeChoice) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = choice === "system" ? "light dark" : choice;
  if (choice === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = choice;
  }
}

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(() => createInitialState());
  const [hydrated, setHydrated] = useState(false);
  const [sessionError, setSessionError] = useState(false);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>("idle");
  const [theme, setThemeState] = useState<ThemeChoice>("system");
  const latestState = useRef(state);
  const pending = useRef<ProgressBatch | null>(null);
  const inFlight = useRef<Promise<boolean> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closingSession = useRef(false);

  const publish = useCallback((next: UserProgressState) => {
    latestState.current = next;
    setState(next);
  }, []);

  const hydrateFromAuth = useCallback((profile: UserProfile, progress?: Partial<UserProgressState> | null) => {
    clearTimeout(timer.current);
    pending.current = { username: profile.username, writer: crypto.randomUUID(), first: 1, changes: [] };
    inFlight.current = null;
    publish(normalizeProgressState(progress, profile));
    setSyncStatus("idle");
    setSessionError(false);
    setHydrated(true);
  }, [publish]);

  const syncProgress = useCallback((): Promise<boolean> => {
    clearTimeout(timer.current);
    if (inFlight.current) return inFlight.current;
    const queue = pending.current;
    if (!queue?.changes.length) return Promise.resolve(true);
    const save = (async () => {
      setSyncStatus("saving");
      try {
        while (queue === pending.current && queue.changes.length) {
          const changes = queue.changes.slice(0, PROGRESS_BATCH_SIZE);
          const res = await fetch("/api/progress", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...queue, changes }),
            signal: AbortSignal.timeout(15_000),
          });
          if (!res.ok) throw new Error("Progress save failed");
          const data = await res.json() as { ok?: boolean; progress?: UserProgressState; acknowledged: number };
          const confirmed = data.acknowledged - queue.first + 1;
          if (!data.ok || !data.progress || !Number.isSafeInteger(confirmed) || confirmed < changes.length || confirmed > queue.changes.length) {
            throw new Error("Progress confirmation missing");
          }
          if (queue !== pending.current) return false;
          const canonical = normalizeProgressState(data.progress, latestState.current.profile);
          queue.changes.splice(0, confirmed);
          queue.first += confirmed;
          publish(applyProgressBatch(canonical, queue));
        }
        if (queue !== pending.current) return false;
        setSyncStatus("saved");
        return true;
      } catch {
        if (queue === pending.current) setSyncStatus("error");
        return false;
      }
    })();
    inFlight.current = save;
    void save.then(() => {
      if (inFlight.current === save) inFlight.current = null;
    });
    return save;
  }, [publish]);

  const dispatch = useCallback((action: StudyAction) => {
    const queue = pending.current;
    if (!queue || closingSession.current || action.type === "LOGIN" || action.type === "LOGOUT") return;
    const current = latestState.current;
    const now = new Date();
    const change = { action: prepareProgressAction(current, action), date: getTodayISO(), timestamp: now.toISOString() };
    const next = applyProgressBatch(current, { ...queue, first: queue.first + queue.changes.length, changes: [change] });
    if (next === current) return;
    queue.changes.push(change);
    publish(next);
    setSyncStatus("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void syncProgress(), 200);
  }, [publish, syncProgress]);

  const logout = useCallback(async () => {
    if (closingSession.current) return false;
    closingSession.current = true;
    try {
      if (!(await syncProgress())) return false;
      const res = await fetch("/api/auth/logout", { method: "POST", signal: AbortSignal.timeout(10_000) });
      if (!res.ok) return false;
      pending.current = null;
      publish(createInitialState());
      setSyncStatus("idle");
      return true;
    } catch {
      return false;
    } finally {
      closingSession.current = false;
    }
  }, [publish, syncProgress]);

  useEffect(() => {
    const load = new AbortController();
    fetch("/api/auth/me", { cache: "no-store", signal: load.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("Session unavailable");
        const data = await res.json() as { authenticated: boolean; profile?: UserProfile; progress?: UserProgressState };
        if (load.signal.aborted || pending.current) return;
        if (data.authenticated && data.profile) hydrateFromAuth(data.profile, data.progress);
        else setHydrated(true);
      })
      .catch(() => {
        if (!load.signal.aborted && !pending.current) setSessionError(true);
      });
    return () => load.abort();
  }, [hydrateFromAuth]);

  useEffect(() => {
    const flushOnLeave = () => {
      const queue = pending.current;
      if (!queue?.changes.length) return;
      const body = JSON.stringify({ ...queue, changes: queue.changes.slice(0, PROGRESS_BATCH_SIZE) });
      const payload = new Blob([body], { type: "application/json" });
      if (payload.size <= 60 * 1024) navigator.sendBeacon("/api/progress", payload);
    };
    const warnOnLeave = (event: BeforeUnloadEvent) => {
      if (!pending.current?.changes.length) return;
      event.preventDefault();
      event.returnValue = true;
    };
    const retry = () => void syncProgress();
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flushOnLeave();
      else retry();
    };
    window.addEventListener("online", retry);
    window.addEventListener("pagehide", flushOnLeave);
    window.addEventListener("beforeunload", warnOnLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("online", retry);
      window.removeEventListener("pagehide", flushOnLeave);
      window.removeEventListener("beforeunload", warnOnLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [syncProgress]);

  useEffect(() => {
    const applyTheme = (stored: string | null) => {
      const next = stored === "dark" || stored === "light" ? stored : "system";
      setThemeState(next);
      applyColorSchemeMeta(next);
    };
    try { applyTheme(window.localStorage.getItem("color-scheme")); } catch { applyTheme(null); }
    const onStorage = (event: StorageEvent) => {
      if (event.key === "color-scheme") applyTheme(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setTheme = (choice: ThemeChoice) => {
    setThemeState(choice);
    applyColorSchemeMeta(choice);
    try {
      if (choice === "system") window.localStorage.removeItem("color-scheme");
      else window.localStorage.setItem("color-scheme", choice);
    } catch {
      // Theme stays applied if browser preferences are unavailable.
    }
  };

  const value = useMemo(() => ({
    state, hydrated, sessionError, syncStatus, dispatch, hydrateFromAuth, syncProgress, logout, theme, setTheme,
  }), [state, hydrated, sessionError, syncStatus, dispatch, hydrateFromAuth, syncProgress, logout, theme]);

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error("useStudy must be used within StudyProvider");
  return ctx;
}
