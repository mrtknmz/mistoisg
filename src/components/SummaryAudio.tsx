"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Headphones, LocateFixed } from "lucide-react";
import { findWordIndexAtMs, teacherAudioUrl, type WordTiming } from "@/lib/teacherAudio";

interface Chapter {
  title: string;
  startMs: number;
}

interface SummaryAudioProps {
  slug: string;
  chapters: Chapter[];
  timings: WordTiming[];
  introduction: ReactNode;
  navigation: ReactNode;
  children: ReactNode;
}

export function SummaryAudio({ slug, chapters, timings, introduction, navigation, children }: SummaryAudioProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLElement>(null);
  const activeWord = useRef<HTMLElement | null>(null);
  const lastScroll = useRef(-Infinity);
  const [hasStarted, setHasStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [followChoice, setFollowChoice] = useState<boolean>();
  const following = followChoice ?? hasStarted;
  const [chapter, setChapter] = useState(0);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const speeds = [...new Set([0.75, 1, 1.25, 1.5, 2, rate])].sort((a, b) => a - b);
  const selectId = "summary-audio-chapter";
  const rateId = "summary-audio-speed";

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  function syncChapter(seconds: number) {
    let index = 0;
    while (index + 1 < chapters.length && seconds * 1000 >= chapters[index + 1].startMs) index++;
    setChapter(index);
  }

  const clearHighlight = useCallback(() => {
    activeWord.current?.classList.remove("misto-word-active");
    activeWord.current?.closest("[data-summary-block]")?.classList.remove("misto-block-active");
    activeWord.current = null;
  }, []);

  const syncWord = useCallback((forceScroll = false) => {
    const player = audio.current;
    if (!player || player.ended || player.error) {
      clearHighlight();
      return;
    }
    const index = findWordIndexAtMs(timings, player.currentTime * 1000);
    if (index < 0) {
      clearHighlight();
      return;
    }
    const word = transcript.current?.querySelector<HTMLElement>(`[data-summary-word="${index}"]`);
    if (!word || (word === activeWord.current && !forceScroll)) return;

    if (word !== activeWord.current) {
      clearHighlight();
      word.classList.add("misto-word-active");
      word.closest("[data-summary-block]")?.classList.add("misto-block-active");
      activeWord.current = word;
    }
    const { top, bottom } = word.getBoundingClientRect();
    const height = window.innerHeight;
    const panel = toolbar.current?.getBoundingClientRect();
    const headerInset = 72;
    const visibleTop = hasStarted && panel && panel.top < headerInset
      ? Math.max(headerInset, panel.bottom + 12)
      : headerInset;
    const visibleBottom = height - 40;
    const now = performance.now();
    if ((top < visibleTop || bottom > visibleBottom) && (forceScroll || now - lastScroll.current > 350)) {
      lastScroll.current = now;
      const center = (Math.min(visibleTop, visibleBottom) + visibleBottom) / 2;
      window.scrollBy({
        top: (top + bottom) / 2 - center,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [clearHighlight, hasStarted, timings]);

  useEffect(() => {
    if (!following || failed) {
      clearHighlight();
      return;
    }
    if (hasStarted || (audio.current?.currentTime ?? 0) > 0) syncWord(true);
    if (!playing) return;
    let frame: number;
    const tick = () => {
      syncWord();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [clearHighlight, failed, following, hasStarted, playing, syncWord]);

  function playFromWord(event: MouseEvent<HTMLDivElement>) {
    if (!(hasStarted || following) || failed || !audio.current || !(event.target instanceof Element)) return;
    const word = event.target.closest<HTMLElement>("[data-summary-word]");
    if (!word || window.getSelection()?.type === "Range") return;
    const timing = timings[Number(word.dataset.summaryWord)];
    if (!timing) return;

    audio.current.currentTime = timing[0] / 1000;
    setFollowChoice(true);
    // A browser can interrupt play() when the recording changes during navigation.
    void audio.current.play().catch(() => {});
  }

  return (
    <div ref={transcript} onClick={playFromWord} className="space-y-5" data-summary-clickable={(hasStarted || following) && !failed}>
      {introduction}
      <section
        ref={toolbar}
        aria-label="Özet dersi dinle"
        className={`misto-card p-4 space-y-3 max-w-3xl ${hasStarted ? "[@media(min-height:520px)]:sticky top-16 z-10" : ""}`}
      >
        <h2 className="flex items-center gap-2 font-semibold">
          <Headphones size={18} aria-hidden="true" /> Özet dersi dinle
        </h2>
        <audio
          ref={audio}
          controls
          preload="metadata"
          aria-label="Özet dersin ses kaydı"
          className="block w-full"
          src={teacherAudioUrl("summaries", slug, "mp3")}
          onTimeUpdate={event => syncChapter(event.currentTarget.currentTime)}
          onSeeked={event => {
            syncChapter(event.currentTarget.currentTime);
            if (following) syncWord(true);
          }}
          onPlay={() => {
            setHasStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            clearHighlight();
          }}
          onRateChange={event => setRate(event.currentTarget.playbackRate)}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
          onLoadedMetadata={() => setFailed(false)}
        />
        {failed ? (
          <div role="status" className="flex items-center gap-3 text-sm">
            <span>Ses kaydı yüklenemedi.</span>
            <button type="button" className="misto-link-gold" onClick={() => audio.current?.load()}>Yeniden dene</button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <button
              type="button"
              aria-pressed={following}
              disabled={!timings.length}
              className="misto-btn-secondary"
              style={following ? {
                borderColor: "var(--accent-gold)",
                background: "var(--accent-soft)",
                color: "var(--accent-gold)",
              } : undefined}
              onClick={() => setFollowChoice(!following)}
            >
              <LocateFixed size={14} aria-hidden="true" />
              {following ? "Takip Et: Açık" : "Takip Et"}
            </button>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <label htmlFor={selectId}>Bölüm</label>
              <select id={selectId} className="misto-btn-secondary max-w-full truncate" value={chapter} onChange={event => {
                const index = Number(event.target.value);
                if (audio.current) audio.current.currentTime = chapters[index].startMs / 1000;
                setChapter(index);
              }}>
                {chapters.map((item, i) => <option key={i} value={i}>{item.title}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor={rateId}>Hız</label>
              <select id={rateId} className="misto-btn-secondary" value={rate} onChange={event => {
                if (audio.current) audio.current.playbackRate = Number(event.target.value);
              }}>
                {speeds.map(rate => <option key={rate} value={rate}>{String(rate).replace(".", ",")}×</option>)}
              </select>
            </div>
          </div>
        )}
      </section>
      {navigation}
      {children}
    </div>
  );
}
