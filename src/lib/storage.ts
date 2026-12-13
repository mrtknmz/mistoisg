import {
  AttemptRecord,
  CardSRS,
  ConfidenceLevel,
  ExamCategory,
  MockExamResult,
  StudyPreferences,
  SummaryQuizProgress,
  TopicMastery,
  UserNote,
  UserProfile,
  UserProgressState,
} from "@/types/study";
import { EXAM_CATEGORY_META } from "@/types/study";
import { FLASHCARDS, QUESTION_BY_ID, TOPICS } from "@/data";

export const STORAGE_KEY = "mistoisg_state_v1";

export function getUserStorageKey(username?: string | null): string {
  if (!username) return STORAGE_KEY;
  return `mistoisg_state_v2:${username.trim().toLowerCase()}`;
}

function normalizeSummarySlugs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string"))];
}

function normalizeSummaryQuizzes(value: unknown): UserProgressState["summaryQuizzes"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).flatMap(([slug, quiz]) => {
    if (!quiz || !Number.isSafeInteger(quiz.position) || quiz.position < 0) return [];
    if (!quiz.answers || typeof quiz.answers !== "object" || Array.isArray(quiz.answers)) return [];
    const answers = Object.fromEntries(Object.entries(quiz.answers).flatMap(([id, answer]) =>
      typeof answer === "number" && Number.isInteger(answer) && answer >= 0 ? [[id, answer] as const] : []
    ));
    return [[slug, { position: quiz.position, answers }]];
  }));
}

export function normalizeProgressState(
  parsed: Partial<UserProgressState> | null | undefined,
  profileOverride?: UserProfile | null,
  today = getTodayISO()
): UserProgressState {
  const base = createInitialState(today);
  if (!parsed || typeof parsed !== "object") {
    return profileOverride !== undefined ? { ...base, profile: profileOverride } : base;
  }
  const merged: UserProgressState = {
    ...base,
    ...parsed,
    readSummarySlugs: normalizeSummarySlugs(parsed.readSummarySlugs),
    summaryQuizzes: normalizeSummaryQuizzes(parsed.summaryQuizzes),
    readTopicIds: Array.isArray(parsed.readTopicIds) ? parsed.readTopicIds : [],
    xpAwardedTopicIds: Array.isArray(parsed.xpAwardedTopicIds)
      ? parsed.xpAwardedTopicIds
      : Array.isArray(parsed.readTopicIds)
      ? [...parsed.readTopicIds]
      : [],
    bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    notes: Array.isArray(parsed.notes) ? parsed.notes : [],
    attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
    mockResults: Array.isArray(parsed.mockResults) ? parsed.mockResults : [],
    completedPathNodes: Array.isArray(parsed.completedPathNodes)
      ? parsed.completedPathNodes
      : [],
    topicMastery: parsed.topicMastery ?? {},
    cardSRS: parsed.cardSRS ?? {},
    preferences: { ...DEFAULT_PREFERENCES, ...(parsed.preferences ?? {}) },
    profile: profileOverride !== undefined ? profileOverride : (parsed.profile ?? null),
  };

  if (merged.lastActiveDate < today) {
    const yesterday = addDaysISO(today, -1);
    const nextStreak =
      merged.lastActiveDate === yesterday
        ? Math.max(1, merged.streakDays) + 1
        : 1;
    merged.todayXp = 0;
    merged.todayMinutes = 0;
    merged.streakDays = nextStreak;
    merged.lastActiveDate = today;
  }
  return merged;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysISO(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function daysUntilDate(targetISO: string): number {
  const [ty, tm, td] = targetISO.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(ty, tm - 1, td);
  const diff = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
] as const;

export function formatDateTR(dateISO: string): string {
  const parts = dateISO.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return dateISO;
  const [y, m, d] = parts;
  const monthName = TR_MONTHS[m - 1];
  if (!monthName) return dateISO;
  return `${d} ${monthName} ${y}`;
}

export function getActiveWrongQuestionIds(attempts: AttemptRecord[]): string[] {
  const latestByQ = new Map<string, AttemptRecord>();
  for (const a of attempts) {
    if (!latestByQ.has(a.questionId)) {
      latestByQ.set(a.questionId, a);
    }
  }
  const activeWrong: string[] = [];
  for (const a of latestByQ.values()) {
    if (!a.isCorrect) activeWrong.push(a.questionId);
  }
  return activeWrong;
}

export function isCardDue(
  srs: CardSRS | undefined,
  today = getTodayISO()
): boolean {
  if (!srs) return false;
  const hasBeenReviewed =
    Boolean(srs.lastReviewedAt) ||
    srs.reps > 0 ||
    srs.intervalDays > 0 ||
    srs.ease !== 2.5;
  return hasBeenReviewed && srs.nextDue <= today;
}

export const DEFAULT_PREFERENCES: StudyPreferences = {
  dailyMinutes: 90,
  dailyXpGoal: 120,
  preferredTime: "20:00",
  examDate: "2026-12-13",
  suggestShorterForNew: true,
  readerFontSize: "normal",
  readerLineHeight: "relaxed",
};

export function createInitialState(today = getTodayISO()): UserProgressState {
  return {
    profile: null,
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
    lastTopicId: TOPICS[0].id,
    xp: 0,
    todayXp: 0,
    todayMinutes: 0,
    streakDays: 1,
    lastActiveDate: today,
    completedPathNodes: [],
    preferences: DEFAULT_PREFERENCES,
  };
}

export function readLegacyProgress(username: string): UserProgressState | null {
  try {
    const raw = window.localStorage.getItem(getUserStorageKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    if (!Array.isArray(parsed?.readTopicIds)) return null;
    const progress = normalizeProgressState(parsed);
    return hasStudyProgress(progress) ? progress : null;
  } catch {
    return null;
  }
}

export function hasStudyProgress(state: UserProgressState): boolean {
  return Boolean(
    state.xp || state.todayMinutes || state.readTopicIds.length || state.readSummarySlugs.length ||
    state.xpAwardedTopicIds?.length || state.bookmarks.length || state.notes.length ||
    state.attempts.length || state.mockResults.length || state.completedPathNodes.length ||
    Object.keys(state.cardSRS).length || Object.keys(state.topicMastery).length ||
    Object.keys(state.summaryQuizzes).length || state.lastTopicId !== TOPICS[0].id ||
    Object.entries(DEFAULT_PREFERENCES).some(([key, value]) => state.preferences[key as keyof StudyPreferences] !== value)
  );
}

export function authenticateUser(
  username: string,
  password: string
): { ok: true; profile: UserProfile } | { ok: false; error: string } {
  const cleanUser = username.trim();
  if (cleanUser.length < 3) {
    return { ok: false, error: "Kullanıcı adı en az 3 karakter olmalıdır." };
  }
  if (!password.trim()) {
    return { ok: false, error: "Şifre boş bırakılamaz." };
  }
  return {
    ok: true,
    profile: {
      username: cleanUser,
      name: cleanUser,
      title: "İşyeri Hekimi Adayı · Aralık 2026",
    },
  };
}

export interface RankInfo {
  title: string;
  level: number;
  minXp: number;
  nextXp: number;
}

const RANKS: RankInfo[] = [
  { title: "Stajyer Hekim", level: 1, minXp: 0, nextXp: 150 },
  { title: "Saha Gözlemcisi", level: 2, minXp: 150, nextXp: 400 },
  { title: "İşyeri Hekimi Adayı", level: 3, minXp: 400, nextXp: 800 },
  { title: "Kıdemli İSG Hekimi", level: 4, minXp: 800, nextXp: 1400 },
  { title: "Başhekim", level: 5, minXp: 1400, nextXp: 2400 },
  { title: "GAZİÖDM Uzmanı", level: 6, minXp: 2400, nextXp: 5000 },
];

export function getRankForXp(xp: number): RankInfo {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].minXp) return RANKS[i];
  }
  return RANKS[0];
}

/**
 * SM-2 inspired flashcard review update
 * quality: 1 = Zor (Tekrar), 3 = Orta, 5 = Biliyorum
 */
export function updateCardSRS(
  prev: CardSRS | undefined,
  quality: 1 | 3 | 5,
  today = getTodayISO()
): CardSRS {
  const base: CardSRS = prev ?? {
    ease: 2.5,
    intervalDays: 0,
    reps: 0,
    nextDue: today,
    starred: false,
  };

  let ease = base.ease;
  let reps = base.reps;
  let intervalDays = base.intervalDays;

  if (quality === 1) {
    reps = 0;
    intervalDays = 0; // due again today
    ease = Math.max(1.3, ease - 0.2);
  } else if (quality === 3) {
    reps += 1;
    intervalDays = reps === 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.3));
  } else {
    reps += 1;
    if (reps === 1) intervalDays = 2;
    else if (reps === 2) intervalDays = 5;
    else intervalDays = Math.round(intervalDays * ease);
    ease = Math.min(3.0, ease + 0.1);
  }

  return {
    ...base,
    ease: Number(ease.toFixed(2)),
    intervalDays,
    reps,
    nextDue: addDaysISO(today, intervalDays),
    lastReviewedAt: today,
  };
}

export function getDueFlashcardsCount(cardSRS: Record<string, CardSRS>): number {
  const today = getTodayISO();
  let due = 0;
  for (const card of FLASHCARDS) {
    if (isCardDue(cardSRS[card.id], today)) {
      due++;
    }
  }
  return due;
}

export function computeExamReadiness(state: UserProgressState): {
  predictedScore: number;
  categoryStats: Record<
    ExamCategory,
    { attempted: number; correct: number; accuracyPct: number | null }
  >;
  highConfidenceErrors: AttemptRecord[];
} {
  const cats: ExamCategory[] = [
    "saglik",
    "mevzuat",
    "genel-isg",
    "hukuk",
    "teknik",
  ];
  const categoryStats = {} as Record<
    ExamCategory,
    { attempted: number; correct: number; accuracyPct: number | null }
  >;

  for (const cat of cats) {
    categoryStats[cat] = { attempted: 0, correct: 0, accuracyPct: null };
  }

  // Deduplicate by latest attempt per question (state.attempts is newest-first)
  const latestByQ = new Map<string, AttemptRecord>();
  for (const a of state.attempts) {
    if (!latestByQ.has(a.questionId)) {
      latestByQ.set(a.questionId, a);
    }
  }

  for (const a of latestByQ.values()) {
    const q = QUESTION_BY_ID[a.questionId];
    if (!q) continue;
    categoryStats[q.category].attempted += 1;
    if (a.isCorrect) categoryStats[q.category].correct += 1;
  }

  let weightedSum = 0;
  let totalWeightCovered = 0;

  for (const cat of cats) {
    const st = categoryStats[cat];
    if (st.attempted > 0) {
      st.accuracyPct = Math.round((st.correct / st.attempted) * 100);
      weightedSum += st.accuracyPct * EXAM_CATEGORY_META[cat].weightPct;
      totalWeightCovered += EXAM_CATEGORY_META[cat].weightPct;
    }
  }

  const readBonus = Math.min(10, Math.round((state.readTopicIds.length / TOPICS.length) * 10));
  const rawScore =
    totalWeightCovered > 0
      ? Math.round(weightedSum / totalWeightCovered)
      : Math.round((state.readTopicIds.length / TOPICS.length) * 45);
  const predictedScore = Math.min(100, Math.max(0, totalWeightCovered > 0 ? Math.round(rawScore * 0.9 + readBonus) : rawScore));

  const highConfidenceErrors = state.attempts.filter(
    (a) => !a.isCorrect && (a.confidence === "certain" || a.confidence === "high")
  );

  return { predictedScore, categoryStats, highConfidenceErrors };
}

export type StudyAction =
  | { type: "TOGGLE_READ_SUMMARY"; slug: string; value?: boolean }
  | { type: "LOGIN"; profile: UserProfile }
  | { type: "LOGOUT" }
  | { type: "SET_LAST_TOPIC"; topicId: string }
  | { type: "TOGGLE_READ_TOPIC"; topicId: string; value?: boolean }
  | { type: "SET_MASTERY"; topicId: string; mastery: TopicMastery }
  | { type: "TOGGLE_BOOKMARK"; topicId: string; value?: boolean }
  | { type: "SAVE_NOTE"; topicId: string; content: string }
  | { type: "DELETE_NOTE"; noteId: string; topicId?: string }
  | {
      type: "RECORD_ATTEMPT";
      questionId: string;
      chapterId: string;
      topicId: string;
      selectedIndex: number;
      correctIndex: number;
      confidence: ConfidenceLevel;
      source: "study" | "exam" | "path";
      skipRewards?: boolean;
    }
  | { type: "REVIEW_CARD"; cardId: string; quality: 1 | 3 | 5 }
  | { type: "TOGGLE_STAR_CARD"; cardId: string; value?: boolean }
  | { type: "SET_SUMMARY_QUIZ_POSITION"; slug: string; position: number }
  | { type: "ANSWER_SUMMARY_QUIZ"; slug: string; questionId: string; answer: number }
  | { type: "RESET_SUMMARY_QUIZ"; slug: string }
  | { type: "RESTORE_SUMMARY_QUIZ"; slug: string; quiz: SummaryQuizProgress }
  | { type: "SAVE_MOCK_RESULT"; result: MockExamResult }
  | { type: "COMPLETE_PATH_NODE"; nodeId: string; xpGain: number }
  | { type: "UPDATE_PREFERENCES"; patch: Partial<StudyPreferences> }
  | { type: "ADD_STUDY_MINUTES"; minutes: number }
  | { type: "IMPORT_STATE"; state: UserProgressState }
  | { type: "RESET_PROGRESS" };

export function progressReducer(
  state: UserProgressState,
  action: StudyAction,
  mutation?: { date: string; timestamp: string; id: string }
): UserProgressState {
  const today = mutation?.date ?? getTodayISO();
  const touchStreak = (s: UserProgressState): UserProgressState => {
    if (s.lastActiveDate >= today) return s;
    const yesterday = addDaysISO(today, -1);
    return {
      ...s,
      lastActiveDate: today,
      todayXp: 0,
      todayMinutes: 0,
      streakDays: s.lastActiveDate === yesterday ? s.streakDays + 1 : 1,
    };
  };

  switch (action.type) {
    case "LOGIN":
      return { ...touchStreak(state), profile: action.profile };
    case "LOGOUT":
      return createInitialState();
    case "SET_LAST_TOPIC":
      return state.lastTopicId === action.topicId ? state : { ...state, lastTopicId: action.topicId };
    case "TOGGLE_READ_SUMMARY": {
      const read = state.readSummarySlugs;
      const exists = read.includes(action.slug);
      const value = action.value ?? !exists;
      if (value === exists) return state;
      return { ...state, readSummarySlugs: !value
        ? read.filter(slug => slug !== action.slug)
        : [...read, action.slug] };
    }
    case "TOGGLE_READ_TOPIC": {
      const s = touchStreak(state);
      const exists = s.readTopicIds.includes(action.topicId);
      const value = action.value ?? !exists;
      if (value === exists) return state;
      const readTopicIds = !value
        ? s.readTopicIds.filter((id) => id !== action.topicId)
        : [...s.readTopicIds, action.topicId];
      const awardedSet = s.xpAwardedTopicIds ?? s.readTopicIds;
      const shouldAward = value && !awardedSet.includes(action.topicId);
      const xpGain = shouldAward ? 20 : 0;
      const minsGain = shouldAward ? 5 : 0;
      return {
        ...s,
        readTopicIds,
        xpAwardedTopicIds: shouldAward
          ? [...awardedSet, action.topicId]
          : awardedSet,
        lastTopicId: action.topicId,
        xp: s.xp + xpGain,
        todayXp: s.todayXp + xpGain,
        todayMinutes: s.todayMinutes + minsGain,
      };
    }
    case "SET_MASTERY":
      return {
        ...state,
        topicMastery: { ...state.topicMastery, [action.topicId]: action.mastery },
      };
    case "TOGGLE_BOOKMARK": {
      const exists = state.bookmarks.includes(action.topicId);
      const value = action.value ?? !exists;
      if (value === exists) return state;
      return {
        ...state,
        bookmarks: !value
          ? state.bookmarks.filter((id) => id !== action.topicId)
          : [...state.bookmarks, action.topicId],
      };
    }
    case "SAVE_NOTE": {
      const trimmed = action.content.trim();
      const existing = state.notes.find((n) => n.topicId === action.topicId);
      if (!trimmed) {
        return {
          ...state,
          notes: state.notes.filter((n) => n.topicId !== action.topicId),
        };
      }
      const now = mutation?.timestamp ?? new Date().toISOString();
      if (existing) {
        return {
          ...state,
          notes: state.notes.map((n) =>
            n.topicId === action.topicId
              ? { ...n, content: trimmed, updatedAt: now }
              : n
          ),
        };
      }
      const newNote: UserNote = {
        id: `note-${mutation?.id ?? Date.now()}`,
        topicId: action.topicId,
        content: trimmed,
        updatedAt: now,
      };
      return { ...state, notes: [newNote, ...state.notes] };
    }
    case "DELETE_NOTE":
      return {
        ...state,
        notes: state.notes.filter((n) => action.topicId ? n.topicId !== action.topicId : n.id !== action.noteId),
      };
    case "RECORD_ATTEMPT": {
      const s = touchStreak(state);
      const isCorrect = action.selectedIndex === action.correctIndex;
      const record: AttemptRecord = {
        id: `att-${mutation?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`}`,
        questionId: action.questionId,
        chapterId: action.chapterId,
        topicId: action.topicId,
        selectedIndex: action.selectedIndex,
        correctIndex: action.correctIndex,
        isCorrect,
        confidence: action.confidence,
        timestamp: mutation?.timestamp ?? new Date().toISOString(),
        source: action.source,
      };
      const xpGain = action.skipRewards ? 0 : isCorrect ? 15 : 5;
      const minsGain = action.skipRewards ? 0 : 1;
      return {
        ...s,
        attempts: [record, ...s.attempts].slice(0, 600),
        xp: s.xp + xpGain,
        todayXp: s.todayXp + xpGain,
        todayMinutes: s.todayMinutes + minsGain,
      };
    }
    case "REVIEW_CARD": {
      const s = touchStreak(state);
      const updated = updateCardSRS(s.cardSRS[action.cardId], action.quality, today);
      const xpGain = action.quality === 5 ? 8 : 4;
      return {
        ...s,
        cardSRS: { ...s.cardSRS, [action.cardId]: updated },
        xp: s.xp + xpGain,
        todayXp: s.todayXp + xpGain,
      };
    }
    case "TOGGLE_STAR_CARD": {
      const prev = state.cardSRS[action.cardId] ?? {
        ease: 2.5,
        intervalDays: 0,
        reps: 0,
        nextDue: today,
        starred: false,
      };
      const starred = action.value ?? !prev.starred;
      if (starred === prev.starred) return state;
      return {
        ...state,
        cardSRS: {
          ...state.cardSRS,
          [action.cardId]: { ...prev, starred },
        },
      };
    }
    case "SET_SUMMARY_QUIZ_POSITION":
    case "ANSWER_SUMMARY_QUIZ":
    case "RESET_SUMMARY_QUIZ":
    case "RESTORE_SUMMARY_QUIZ": {
      const existing = state.summaryQuizzes[action.slug];
      const quiz = existing ?? { position: 0, answers: {} };
      let next: SummaryQuizProgress;
      switch (action.type) {
        case "SET_SUMMARY_QUIZ_POSITION":
          next = { ...quiz, position: action.position };
          break;
        case "ANSWER_SUMMARY_QUIZ":
          if (quiz.answers[action.questionId] !== undefined) return state;
          next = { ...quiz, answers: { ...quiz.answers, [action.questionId]: action.answer } };
          break;
        case "RESET_SUMMARY_QUIZ":
          next = { position: 0, answers: {} };
          break;
        case "RESTORE_SUMMARY_QUIZ":
          if (existing) return state;
          next = action.quiz;
          break;
      }
      return { ...state, summaryQuizzes: { ...state.summaryQuizzes, [action.slug]: next } };
    }
    case "SAVE_MOCK_RESULT": {
      const s = touchStreak(state);
      const xpGain = action.result.passed ? 120 : 60;
      const mins = Math.max(5, Math.round(action.result.durationSeconds / 60));
      return {
        ...s,
        mockResults: [action.result, ...s.mockResults].slice(0, 30),
        xp: s.xp + xpGain,
        todayXp: s.todayXp + xpGain,
        todayMinutes: s.todayMinutes + mins,
      };
    }
    case "COMPLETE_PATH_NODE": {
      const s = touchStreak(state);
      const already = s.completedPathNodes.includes(action.nodeId);
      return {
        ...s,
        completedPathNodes: already
          ? s.completedPathNodes
          : [...s.completedPathNodes, action.nodeId],
        xp: s.xp + (already ? 10 : action.xpGain),
        todayXp: s.todayXp + (already ? 10 : action.xpGain),
      };
    }
    case "UPDATE_PREFERENCES":
      return {
        ...state,
        preferences: { ...state.preferences, ...action.patch },
      };
    case "ADD_STUDY_MINUTES": {
      const s = touchStreak(state);
      return { ...s, todayMinutes: s.todayMinutes + action.minutes };
    }
    case "IMPORT_STATE":
      return normalizeProgressState(action.state, state.profile, today);
    case "RESET_PROGRESS":
      return {
        ...createInitialState(today),
        profile: state.profile,
      };
    default:
      return state;
  }
}
