"use client";

import React, { use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LESSON_EXERCISES } from "@/data/lessonExercises";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  LocateFixed,
  Maximize2,
  MessageCircle,
  Minimize2,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Volume2,
} from "lucide-react";
import { useStudy } from "@/components/StudyProvider";
import { LESSON_SYMBOLS } from "@/data/lessonSymbols";
import { LESSON_REFERENCES } from "@/data/lessonReferences";
import {
  CHAPTER_BY_ID,
  COMPARISONS,
  getNextTopic,
  getPrevTopic,
  getQuestionsByTopic,
  TOPIC_BY_ID,
  TOPICS,
} from "@/data";
import { MASTERY_LABELS, TopicMastery } from "@/types/study";

import { findWordIndexAtMs, TEACHER_AUDIO_REVISION, TEACHER_AUDIO_VOICE, teacherAudioUrl } from "@/lib/teacherAudio";

interface LessonAudioData {
  topicId: string;
  voiceId: string;
  revision: string;
  wordCount: number;
  durationMs: number;
  timings: [number, number][];
}

interface TokenizedBlock {
  startIdx: number;
  endIdx: number;
  words: string[];
}

function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function LessonReaderPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = use(params);
  const { state, dispatch, syncProgress } = useStudy();
  const topic = TOPIC_BY_ID[topicId] ?? TOPICS[0];
  const chapter = CHAPTER_BY_ID[topic.chapterId];
  const exercise = LESSON_EXERCISES[topic.id];
  const symbols = LESSON_SYMBOLS[topic.id];
  const nextTopic = getNextTopic(topic.id);
  const prevTopic = getPrevTopic(topic.id);
  const topicQuestions = getQuestionsByTopic(topic.id);
  const relatedComparisons = COMPARISONS.filter((c) =>
    c.relatedTopicIds.includes(topic.id)
  );

  const isRead = state.readTopicIds.includes(topic.id);
  const isBookmarked = state.bookmarks.includes(topic.id);
  const currentMastery = state.topicMastery[topic.id];
  const existingNote = state.notes.find((n) => n.topicId === topic.id);

  const referenceList = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const openReferences = () => {
      if (location.hash === "#ders-kaynaklari" && referenceList.current) {
        referenceList.current.open = true;
        referenceList.current.scrollIntoView({ block: "start" });
      }
    };
    openReferences();
    window.addEventListener("hashchange", openReferences);
    return () => window.removeEventListener("hashchange", openReferences);
  }, [topic.id]);

  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(existingNote?.content ?? "");
  const [noteSavedMsg, setNoteSavedMsg] = useState("");
  const [readerSettingsOpen, setReaderSettingsOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  // Studio Teacher Audio & Live Word-Tracking ("Dinle" + "Takip Et")
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastScrolledWordRef = useRef<number>(-1);
  const [audioData, setAudioData] = useState<LessonAudioData | null>(null);
  const [audioBarOpen, setAudioBarOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [followMode, setFollowMode] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number>(-1);

  // Build deterministic global word indices matching scripts/generate_lesson_audio.py 100%
  const tokenized = useMemo(() => {
    let cursor = 0;
    const makeBlock = (text: string): TokenizedBlock => {
      const words = text.trim().split(/\s+/).filter(Boolean);
      const startIdx = cursor;
      cursor += words.length;
      return { startIdx, endIdx: cursor - 1, words };
    };

    const title = makeBlock(topic.title);
    const subtitle = makeBlock(topic.subtitle);
    const summary = makeBlock(topic.summary);
    const paragraphs = topic.paragraphs.map((p) => makeBlock(p));
    const callouts = (topic.callouts ?? []).map((c) => ({
      title: makeBlock(c.title),
      body: makeBlock(c.body),
    }));
    const keyPoints = topic.keyPoints.map((kp) => makeBlock(kp));

    return {
      title,
      subtitle,
      summary,
      paragraphs,
      callouts,
      keyPoints,
      totalWords: cursor,
    };
  }, [topic]);

  // Remember last visited topic
  useEffect(() => {
    if (state.lastTopicId !== topic.id) {
      dispatch({ type: "SET_LAST_TOPIC", topicId: topic.id });
    }
  }, [topic.id, state.lastTopicId, dispatch]);

  useEffect(() => {
    setNoteDraft(existingNote?.content ?? "");
  }, [existingNote?.content, topic.id]);

  // Load word-level timing map for current topic & reset audio state on topic change
  useEffect(() => {
    let cancelled = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setAudioData(null);
    setCurrentTimeSec(0);
    setDurationSec(0);
    setActiveWordIdx(-1);
    lastScrolledWordRef.current = -1;

    fetch(teacherAudioUrl("lessons", topic.id, "json"))
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LessonAudioData | null) => {
        if (
          !cancelled && data?.topicId === topic.id &&
          data.revision === TEACHER_AUDIO_REVISION &&
          data.voiceId === TEACHER_AUDIO_VOICE &&
          data.wordCount === tokenized.totalWords &&
          Array.isArray(data.timings) && data.timings.length === tokenized.totalWords &&
          Number.isFinite(data.durationMs) && data.durationMs > 0
        ) {
          setAudioData(data);
          setDurationSec(data.durationMs / 1000);
        }
      })
      .catch(() => {
        if (!cancelled) setAudioData(null);
      });

    return () => {
      cancelled = true;
    };
  }, [topic.id, tokenized.totalWords]);

  // High-frequency 60fps word tracking loop while playing
  const syncWordFromAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const tSec = audio.currentTime;
    setCurrentTimeSec(tSec);
    if (audioData?.timings?.length) {
      const idx = findWordIndexAtMs(audioData.timings, tSec * 1000);
      setActiveWordIdx((prev) => (prev !== idx ? idx : prev));
    }
  }, [audioData]);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }
    const tick = () => {
      syncWordFromAudio();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, syncWordFromAudio]);

  // Auto-scroll active word smoothly into comfortable reading viewport when "Takip Et" is active
  const scrollToWord = useCallback((wordIdx: number, force = false) => {
    if (wordIdx < 0) return;
    const el = document.querySelector<HTMLElement>(`[data-w="${wordIdx}"]`);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const outOfComfortZone = rect.top < vh * 0.22 || rect.bottom > vh * 0.76;
    if (force || outOfComfortZone) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  useEffect(() => {
    if (!followMode || activeWordIdx < 0) return;
    if (lastScrolledWordRef.current === activeWordIdx) return;
    lastScrolledWordRef.current = activeWordIdx;
    scrollToWord(activeWordIdx, false);
  }, [activeWordIdx, followMode, scrollToWord]);

  // Toggle Play/Pause & auto-activate "Takip Et" on listen start
  const handleToggleListen = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setAudioBarOpen(true);
    setFollowMode(true); // Automatically activate "Takip Et" when listening starts
    audio.playbackRate = playbackRate;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [isPlaying, playbackRate]);

  // Seek directly to any clicked word in the lesson
  const handleWordClick = useCallback(
    async (wordIdx: number) => {
      if (!audioData?.timings?.[wordIdx] || !audioRef.current) return;
      const [startMs] = audioData.timings[wordIdx];
      const audio = audioRef.current;
      audio.currentTime = Math.max(0, startMs / 1000);
      setActiveWordIdx(wordIdx);
      setCurrentTimeSec(audio.currentTime);
      setAudioBarOpen(true);
      setFollowMode(true);
      if (!isPlaying) {
        audio.playbackRate = playbackRate;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          // ignore autoplay restriction
        }
      }
    },
    [audioData, isPlaying, playbackRate]
  );

  const handleSkipSeconds = (deltaSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxDur = audio.duration || durationSec || 0;
    audio.currentTime = Math.max(0, Math.min(maxDur, audio.currentTime + deltaSec));
    syncWordFromAudio();
  };

  const handleChangeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  // Auto-start if URL has ?autoplay=1
  useEffect(() => {
    if (typeof window === "undefined" || !audioData) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("autoplay") === "1" && !isPlaying && currentTimeSec === 0) {
      setAudioBarOpen(true);
      setFollowMode(true);
      const audio = audioRef.current;
      if (audio) {
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioData]);

  const handleSaveNote = async () => {
    dispatch({ type: "SAVE_NOTE", topicId: topic.id, content: noteDraft });
    setNoteSavedMsg("Not kaydediliyor…");
    setNoteSavedMsg(await syncProgress() ? "Not kaydedildi." : "Not kaydedilemedi. Hesap menüsünden tekrar dene.");
    setTimeout(() => setNoteSavedMsg(""), 2000);
  };

  const fontSizeClass =
    state.preferences.readerFontSize === "xlarge"
      ? "text-[1.22rem]"
      : state.preferences.readerFontSize === "large"
      ? "text-[1.12rem]"
      : "text-[1.03rem]";

  const lineHeightClass =
    state.preferences.readerLineHeight === "relaxed"
      ? "leading-[1.85]"
      : "leading-[1.65]";

  const trackingActive = audioBarOpen || isPlaying || activeWordIdx >= 0;

  const renderTrackedWords = (block: TokenizedBlock) =>
    block.words.map((word, idx) => {
      const globalIdx = block.startIdx + idx;
      const isCurrentWord = followMode && globalIdx === activeWordIdx;
      return (
        <React.Fragment key={globalIdx}>
          <span
            data-w={globalIdx}
            onClick={trackingActive ? () => handleWordClick(globalIdx) : undefined}
            title={trackingActive ? "Bu kelimeden dinlemeye başla" : undefined}
            className={`misto-word ${
              trackingActive ? "misto-word-clickable" : ""
            } ${isCurrentWord ? "misto-word-active" : ""}`}
          >
            {word}
          </span>
          {idx < block.words.length - 1 ? " " : ""}
        </React.Fragment>
      );
    });

  const isBlockActive = (block: TokenizedBlock) =>
    followMode &&
    activeWordIdx >= block.startIdx &&
    activeWordIdx <= block.endIdx;

  return (
    <article
      className={`pb-16 transition-all ${focusMode ? "max-w-[740px] mx-auto" : "max-w-[820px]"}`}
    >
      {/* Hidden HTML5 Studio Audio Element */}
      <audio
        ref={audioRef}
        src={teacherAudioUrl("lessons", topic.id, "mp3")}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDurationSec(d);
        }}
        onTimeUpdate={syncWordFromAudio}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setActiveWordIdx(-1);
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Ders konumu"
        className="text-xs sm:text-sm mb-4 flex flex-wrap items-center gap-1.5"
        style={{ color: "var(--muted)" }}
      >
        <Link href="/curriculum" className="hover:underline">
          Ders
        </Link>
        <span aria-hidden="true">›</span>
        <Link href={`/curriculum#${chapter.id}`} className="hover:underline">
          Bölüm {chapter.number} · {chapter.title}
        </Link>
      </nav>

      {/* Editorial Header */}
      <header className="pb-6 border-b" style={{ borderColor: "var(--line)" }}>
        <div>
          <h1
            className={`font-serif-editorial text-3xl sm:text-[2.3rem] font-semibold leading-tight ${
              isBlockActive(tokenized.title) ? "misto-block-active" : ""
            }`}
          >
            {renderTrackedWords(tokenized.title)}
          </h1>
          <p
            className={`mt-2 text-sm sm:text-base ${
              isBlockActive(tokenized.subtitle) ? "misto-block-active" : ""
            }`}
            style={{ color: "var(--muted)" }}
          >
            {renderTrackedWords(tokenized.subtitle)}
          </p>
        </div>

        {/* Utility Toolbar: Yer imi · Notlar · Okuma ayarları · Odak · Dinle · Takip Et */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch({ type: "TOGGLE_BOOKMARK", topicId: topic.id })}
              aria-pressed={isBookmarked}
              className="misto-btn-secondary text-xs"
              style={
                isBookmarked
                  ? {
                      borderColor: "var(--accent-edge)",
                      background: "var(--accent-soft)",
                      color: "var(--accent-gold)",
                    }
                  : undefined
              }
            >
              <Bookmark size={14} aria-hidden="true" />
              <span>{isBookmarked ? "Yer iminde" : "Yer imi"}</span>
            </button>

            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              aria-expanded={noteOpen}
              className="misto-btn-secondary text-xs"
              style={
                existingNote
                  ? { borderColor: "var(--accent-edge)" }
                  : undefined
              }
            >
              <NotebookPen size={14} aria-hidden="true" />
              <span>Notlar {existingNote ? "(1)" : ""}</span>
            </button>

            <button
              type="button"
              onClick={() => setReaderSettingsOpen((v) => !v)}
              aria-expanded={readerSettingsOpen}
              className="misto-btn-secondary text-xs"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Okuma ayarları</span>
            </button>

            <button
              type="button"
              onClick={() => setFocusMode((v) => !v)}
              aria-pressed={focusMode}
              className="misto-btn-secondary text-xs"
            >
              {focusMode ? (
                <Minimize2 size={14} aria-hidden="true" />
              ) : (
                <Maximize2 size={14} aria-hidden="true" />
              )}
              <span>Odak</span>
            </button>

            {/* Dinle Button (Teacher Voiceover + Auto-Activating Word Follow) */}
            <button
              type="button"
              onClick={handleToggleListen}
              aria-pressed={isPlaying}
              data-testid="lesson-listen-btn"
              className="misto-btn-secondary text-xs font-semibold"
              style={
                isPlaying || audioBarOpen
                  ? {
                      borderColor: "var(--accent-gold)",
                      background: "var(--accent-soft)",
                      color: "var(--accent-gold)",
                    }
                  : {
                      borderColor: "var(--accent-edge)",
                    }
              }
            >
              {isPlaying ? (
                <Pause size={14} aria-hidden="true" />
              ) : (
                <Volume2 size={14} aria-hidden="true" />
              )}
              <span>{isPlaying ? "Duraklat" : currentTimeSec > 0 ? "Dinlemeye devam et" : "Dinle"}</span>
            </button>

            {/* Takip Et Toggle (Auto-activated on Listen, can also be toggled or re-centered anytime) */}
            <button
              type="button"
              onClick={() => {
                const next = !followMode;
                setFollowMode(next);
                if (next && activeWordIdx >= 0) {
                  scrollToWord(activeWordIdx, true);
                }
              }}
              aria-pressed={followMode}
              data-testid="lesson-follow-btn"
              className="misto-btn-secondary text-xs"
              style={
                followMode
                  ? {
                      borderColor: "var(--accent-gold)",
                      background: "var(--accent-soft)",
                      color: "var(--accent-gold)",
                    }
                  : undefined
              }
            >
              <LocateFixed size={14} aria-hidden="true" />
              <span>{followMode ? "Takip Et: Açık" : "Takip Et"}</span>
            </button>
          </div>

          <Link href="/notes" className="misto-link-gold text-xs">
            Notlarım
          </Link>
        </div>

        {/* Sticky Studio Teacher Audio Player Bar */}
        {(audioBarOpen || isPlaying) && (
          <div
            data-testid="lesson-audio-bar"
            className="mt-4 p-3.5 sm:p-4 rounded-xl border sticky top-3 z-30 shadow-lg space-y-2.5"
            style={{
              background: "var(--panel)",
              borderColor: "var(--accent-edge)",
              borderTop: "2px solid var(--accent-gold)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleListen}
                  aria-label={isPlaying ? "Dersi duraklat" : "Dersi oynat"}
                  className="misto-btn-primary text-xs py-1.5 px-3 min-h-[34px]"
                >
                  {isPlaying ? (
                    <Pause size={14} aria-hidden="true" />
                  ) : (
                    <Play size={14} aria-hidden="true" />
                  )}
                  <span>{isPlaying ? "Duraklat" : "Oynat"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSkipSeconds(-10)}
                  aria-label="10 saniye geri"
                  className="misto-btn-secondary text-xs py-1 px-2.5 min-h-[34px]"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>10 sn</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSkipSeconds(10)}
                  aria-label="10 saniye ileri"
                  className="misto-btn-secondary text-xs py-1 px-2.5 min-h-[34px]"
                >
                  <RotateCw size={13} aria-hidden="true" />
                  <span>10 sn</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Speed Selector */}
                <div className="flex items-center gap-1" role="group" aria-label="Okuma hızı">
                  {[0.85, 1, 1.15, 1.25, 1.5].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => handleChangeSpeed(spd)}
                      className="px-2 py-1 rounded text-[11px] font-mono-tabular border cursor-pointer"
                      style={{
                        background:
                          playbackRate === spd ? "var(--accent-soft)" : "var(--raised)",
                        borderColor:
                          playbackRate === spd ? "var(--accent-gold)" : "var(--line)",
                        color:
                          playbackRate === spd ? "var(--accent-gold)" : "var(--muted)",
                      }}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                {/* Live Word Follow Pill */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !followMode;
                    setFollowMode(next);
                    if (next && activeWordIdx >= 0) {
                      scrollToWord(activeWordIdx, true);
                    }
                  }}
                  aria-pressed={followMode}
                  className="px-2.5 py-1 rounded text-xs font-medium border cursor-pointer flex items-center gap-1.5"
                  style={{
                    background: followMode ? "var(--accent-soft)" : "var(--raised)",
                    borderColor: followMode ? "var(--accent-gold)" : "var(--line)",
                    color: followMode ? "var(--accent-gold)" : "var(--muted)",
                  }}
                >
                  <LocateFixed size={13} aria-hidden="true" />
                  <span>{followMode ? "Canlı Kelime Takibi: Açık" : "Kelime Takibi: Kapalı"}</span>
                </button>
              </div>
            </div>

            {/* Scrubber & Timestamp */}
            <div className="flex items-center gap-3">
              <span
                className="text-xs font-mono-tabular shrink-0"
                style={{ color: "var(--accent-gold)" }}
              >
                {formatAudioTime(currentTimeSec)}
              </span>
              <input
                type="range"
                aria-label="Ders ses kaydı ilerleme çubuğu"
                min={0}
                max={Math.max(1, durationSec)}
                step={0.1}
                value={Math.min(currentTimeSec, Math.max(1, durationSec))}
                onChange={(e) => {
                  const nextSec = Number(e.target.value);
                  if (audioRef.current) {
                    audioRef.current.currentTime = nextSec;
                  }
                  setCurrentTimeSec(nextSec);
                  if (audioData?.timings?.length) {
                    const idx = findWordIndexAtMs(audioData.timings, nextSec * 1000);
                    setActiveWordIdx(idx);
                  }
                }}
                className="w-full accent-[var(--accent-gold)] cursor-pointer h-1.5"
              />
              <span
                className="text-xs font-mono-tabular shrink-0"
                style={{ color: "var(--muted)" }}
              >
                {formatAudioTime(durationSec)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]" style={{ color: "var(--muted)" }}>
              <span>
                Hoca Anlatımı · Kelimeye tıklayarak istediğiniz cümleden dinlemeye başlayabilirsiniz.
              </span>
              {activeWordIdx >= 0 && (
                <span className="font-mono-tabular" style={{ color: "var(--accent-gold)" }}>
                  Kelime {activeWordIdx + 1} / {tokenized.totalWords}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Expandable Reader Typography Settings */}
        {readerSettingsOpen && (
          <div
            className="mt-4 p-4 rounded-xl border flex flex-wrap items-center gap-5 text-xs"
            style={{ background: "var(--raised)", borderColor: "var(--line)" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--muted)" }}>Yazı boyutu:</span>
              {(["normal", "large", "xlarge"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_PREFERENCES",
                      patch: { readerFontSize: sz },
                    })
                  }
                  className="px-2.5 py-1 rounded border cursor-pointer"
                  style={{
                    background:
                      state.preferences.readerFontSize === sz
                        ? "var(--accent-soft)"
                        : "var(--panel)",
                    borderColor:
                      state.preferences.readerFontSize === sz
                        ? "var(--accent-edge)"
                        : "var(--line)",
                    color:
                      state.preferences.readerFontSize === sz
                        ? "var(--accent-gold)"
                        : "var(--text)",
                  }}
                >
                  {sz === "normal" ? "Normal" : sz === "large" ? "Büyük" : "Çok Büyük"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--muted)" }}>Satır aralığı:</span>
              {(["normal", "relaxed"] as const).map((lh) => (
                <button
                  key={lh}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_PREFERENCES",
                      patch: { readerLineHeight: lh },
                    })
                  }
                  className="px-2.5 py-1 rounded border cursor-pointer"
                  style={{
                    background:
                      state.preferences.readerLineHeight === lh
                        ? "var(--accent-soft)"
                        : "var(--panel)",
                    borderColor:
                      state.preferences.readerLineHeight === lh
                        ? "var(--accent-edge)"
                        : "var(--line)",
                    color:
                      state.preferences.readerLineHeight === lh
                        ? "var(--accent-gold)"
                        : "var(--text)",
                  }}
                >
                  {lh === "normal" ? "Standart" : "Geniş"}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Inline Topic Note Editor */}
        {noteOpen && (
          <div
            className="mt-4 p-4 rounded-xl border space-y-3"
            style={{ background: "var(--panel)", borderColor: "var(--line)" }}
          >
            <label
              htmlFor="topic-note-input"
              className="block text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent-gold)" }}
            >
              Bu konuya kişisel notun
            </label>
            <textarea
              id="topic-note-input"
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Sınavdan önce mutlaka göz atmak istediğin formül, rakam veya hatırlatmayı buraya yaz…"
              className="misto-input text-sm"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs" aria-live="polite" style={{ color: "var(--success)" }}>
                {noteSavedMsg}
              </span>
              <button
                type="button"
                onClick={handleSaveNote}
                className="misto-btn-primary text-xs py-2 px-4"
              >
                Notu kaydet
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Summary Lead */}
      <div
        className={`mt-6 p-5 rounded-xl border-l-2 ${
          isBlockActive(tokenized.summary) ? "ring-1 ring-[var(--accent-gold)]" : ""
        }`}
        style={{
          background: "var(--raised)",
          borderLeftColor: "var(--accent-gold)",
        }}
      >
        <div
          className="text-xs font-semibold uppercase tracking-wider mb-1.5"
          style={{ color: "var(--accent-gold)" }}
        >
          Özet · Sınav Getirisi: {topic.examYield} · {topic.readingMinutes} dk
        </div>
        <p className="font-serif-editorial text-base leading-relaxed">
          {renderTrackedWords(tokenized.summary)}
        </p>
      </div>

      {/* Main Editorial Textbook Prose */}
      <div
        className={`mt-7 space-y-5 font-serif-editorial ${fontSizeClass} ${lineHeightClass}`}
        style={{ color: "var(--text)" }}
      >
        {tokenized.paragraphs.map((pBlock, idx) => (
          <p
            key={idx}
            className={isBlockActive(pBlock) ? "misto-block-active" : ""}
          >
            {renderTrackedWords(pBlock)}
          </p>
        ))}
      </div>

      {/* Inline Visual Reference Tables (exact Deutscher Kater gold-topped syntax card style) */}
      {topic.tables && topic.tables.length > 0 && (
        <div className="mt-8 space-y-6">
          {topic.tables.map((tbl, idx) => (
            <section key={idx} className="misto-hero-card p-5 overflow-x-auto">
              <h2 className="font-serif-editorial text-lg font-semibold mb-3">
                {tbl.title}
              </h2>
              <table className="w-full text-left border-collapse text-sm">
                <caption className="visually-hidden">{tbl.title}</caption>
                <thead>
                  <tr className="border-b" style={{ borderColor: "var(--line-strong)" }}>
                    {tbl.headers.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="py-2.5 pr-4 text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--line)" }}>
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx} style={{ borderColor: "var(--line)" }}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 pr-4 align-top ${
                            cIdx === 0 ? "font-medium" : ""
                          }`}
                          style={{
                            color: cIdx === 0 ? "var(--text)" : "var(--muted)",
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      )}

      {/* Callouts (2026 Update, Clinical Case, Exam Tip, Warning) */}
      {topic.callouts && topic.callouts.length > 0 && (
        <div className="mt-7 space-y-4">
          {topic.callouts.map((c, idx) => {
            const cTokens = tokenized.callouts[idx];
            const calloutActive =
              cTokens &&
              (isBlockActive(cTokens.title) || isBlockActive(cTokens.body));
            const Icon =
              c.kind === "clinical-case"
                ? Stethoscope
                : c.kind === "warning"
                ? AlertTriangle
                : Sparkles;
            const borderCol =
              c.kind === "warning"
                ? "var(--danger)"
                : c.kind === "update-2026"
                ? "var(--accent-gold)"
                : "var(--accent-edge)";
            const bgCol =
              c.kind === "warning"
                ? "var(--danger-soft)"
                : c.kind === "update-2026"
                ? "var(--accent-soft)"
                : "var(--panel)";

            return (
              <aside
                key={idx}
                className={`p-5 rounded-xl border ${
                  calloutActive ? "ring-1 ring-[var(--accent-gold)]" : ""
                }`}
                style={{ background: bgCol, borderColor: borderCol }}
              >
                <div
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{
                    color:
                      c.kind === "warning"
                        ? "var(--danger)"
                        : "var(--accent-gold)",
                  }}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>
                    {cTokens ? renderTrackedWords(cTokens.title) : c.title}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                  {cTokens ? renderTrackedWords(cTokens.body) : c.body}
                </p>
              </aside>
            );
          })}
        </div>
      )}

      {/* Key Exam Bullet Points */}
      <section className="mt-8 misto-card p-5 sm:p-6">
        <h2
          className="font-serif-editorial text-lg font-semibold mb-3"
          style={{ color: "var(--accent-gold)" }}
        >
          Konunun Özet Noktaları
        </h2>
        <ul className="space-y-2.5 text-sm leading-relaxed">
          {tokenized.keyPoints.map((kpBlock, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2.5 ${
                isBlockActive(kpBlock) ? "misto-block-active" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "var(--accent-gold)" }}
              />
              <span>{renderTrackedWords(kpBlock)}</span>
            </li>
          ))}
        </ul>
      </section>

      {symbols && (
        <section className="mt-6 misto-card p-5 sm:p-6" aria-labelledby={symbols.id}>
          <h2 id={symbols.id} className="font-serif-editorial text-lg font-semibold">{symbols.title}</h2>
          <p className="mt-2 text-sm leading-relaxed">{symbols.introduction}</p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {symbols.signs.map((sign) => (
              <figure key={sign.file} className="flex flex-col items-center gap-2 text-center">
                <Image src={`/egitim/${sign.file}.png`} alt={sign.shape} width={88} height={82} className="h-20 w-24 object-contain" />
                <figcaption className="text-sm">{sign.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {exercise && (
        <section className="mt-6 misto-card p-5 sm:p-6" aria-labelledby="exercise-title">
          <h2 id="exercise-title" className="font-serif-editorial text-lg font-semibold">{exercise.title}</h2>
          {topic.id === "M12-T46" && (
            <div className="my-4 flex flex-wrap items-center gap-5">
              <Image src="/egitim/yaya-yolu.png" width={76} height={76} alt="Mavi daire içinde yürüyen beyaz insan figürü" />
              <Image src="/egitim/acil-cikis.png" width={104} height={68} alt="Yeşil dikdörtgen üzerinde kapıya doğru yönelen kişi ve sol ok" />
            </div>
          )}
          <p className="mt-3 leading-relaxed">{exercise.question}</p>
          <details key={topic.id} className="mt-3">
            <summary className="cursor-pointer font-medium text-[var(--accent-gold)]">Çözümü göster</summary>
            <p className="mt-2 leading-relaxed">{exercise.answer}</p>
          </details>
        </section>
      )}

      {LESSON_REFERENCES[topic.id] && (
        <details id="ders-kaynaklari" ref={referenceList} className="mt-6 scroll-mt-20 text-sm">
          <summary className="cursor-pointer font-medium">Ders kaynakları</summary>
          <ul className="mt-2 space-y-1.5">
            {LESSON_REFERENCES[topic.id]?.map((reference) => (
              <li key={reference.href}>
                <a className="misto-link-gold" href={reference.href} target="_blank" rel="noreferrer">
                  {reference.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}

      {/* Related Comparisons */}
      {relatedComparisons.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--muted)" }}>
            İlgili Karşılaştırma Tabloları
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedComparisons.map((cmp) => (
              <Link
                key={cmp.id}
                href={`/compare?pair=${cmp.slug}`}
                className="misto-btn-secondary text-xs"
              >
                {cmp.title} →
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Okuma durumu + Konu bilgim (3-tier mastery) — exact Deutscher Kater footer */}
      <section
        className="mt-9 pt-7 border-t space-y-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-lg font-semibold">Okuma durumu</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
              Okundu olarak işaretlediğinde +20 XP kazanırsın.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "TOGGLE_READ_TOPIC", topicId: topic.id })}
            className={isRead ? "misto-btn-secondary" : "misto-btn-primary"}
            style={
              isRead
                ? {
                    borderColor: "var(--success)",
                    background: "var(--success-soft)",
                    color: "var(--success)",
                  }
                : undefined
            }
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{isRead ? "Okundu olarak işaretlendi" : "Okundu olarak işaretle (+20 XP)"}</span>
          </button>
        </div>

        <div>
          <h3 className="font-serif-editorial text-base font-semibold mb-2.5">
            Konu bilgim
          </h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Konu bilgim seviyesi">
            {(["learning", "review", "ready"] as TopicMastery[]).map((m) => {
              const active = currentMastery === m;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    dispatch({ type: "SET_MASTERY", topicId: topic.id, mastery: m })
                  }
                  className="px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors"
                  style={{
                    background: active ? "var(--accent-soft)" : "var(--panel)",
                    borderColor: active ? "var(--accent-edge)" : "var(--line)",
                    color: active ? "var(--accent-gold)" : "var(--muted)",
                  }}
                >
                  {MASTERY_LABELS[m]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Learning Goals + Practice & Tutor Links */}
        <div className="misto-card p-5 space-y-4">
          <h3 className="font-serif-editorial text-base font-semibold">
            Öğrenme hedefleri
          </h3>
          <ul className="space-y-1.5 text-sm" style={{ color: "var(--muted)" }}>
            {topic.goals.map((g) => (
              <li key={g.id}>• {g.title}</li>
            ))}
          </ul>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={`/study?topic=${topic.id}&count=${Math.max(5, topicQuestions.length)}`}
              className="misto-btn-primary text-sm"
            >
              <span>Bu konuyu çalış ({topicQuestions.length} soru)</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href={`/tutor?topic=${topic.id}`}
              className="misto-btn-secondary text-sm"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Hekim Asistanına sor</span>
            </Link>
          </div>
        </div>

        {/* Prev / Next Topic Navigation */}
        <div
          className="pt-4 border-t flex items-center justify-between gap-4"
          style={{ borderColor: "var(--line)" }}
        >
          {prevTopic ? (
            <Link
              href={`/learn/${prevTopic.id}`}
              className="flex items-center gap-2 text-sm hover:underline min-w-0"
              style={{ color: "var(--muted)" }}
            >
              <ArrowLeft size={15} aria-hidden="true" className="shrink-0" />
              <span className="truncate">{prevTopic.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextTopic && (
            <Link
              href={`/learn/${nextTopic.id}`}
              className="flex items-center gap-2 text-sm font-medium hover:underline min-w-0 text-right"
              style={{ color: "var(--accent-gold)" }}
            >
              <span className="truncate">{nextTopic.title}</span>
              <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
