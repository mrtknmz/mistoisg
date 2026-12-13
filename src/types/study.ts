export type ExamCategory =
  | "saglik"
  | "mevzuat"
  | "genel-isg"
  | "hukuk"
  | "teknik";

export const EXAM_CATEGORY_META: Record<
  ExamCategory,
  { label: string; shortLabel: string; weightPct: number; questionTarget: string }
> = {
  saglik: {
    label: "Sağlık Bilgileri, Klinik Tıp ve Meslek Hastalıkları",
    shortLabel: "Sağlık & Klinik",
    weightPct: 50,
    questionTarget: "~25 soru",
  },
  mevzuat: {
    label: "İSG Mevzuatı (6331 ve Yönetmelikler)",
    shortLabel: "İSG Mevzuatı",
    weightPct: 25,
    questionTarget: "~12-13 soru",
  },
  "genel-isg": {
    label: "Genel İSG Konuları ve Organizasyon",
    shortLabel: "Genel İSG",
    weightPct: 15,
    questionTarget: "~7-8 soru",
  },
  hukuk: {
    label: "Genel Hukuk (4857 İş & 5510 SGK)",
    shortLabel: "Genel Hukuk",
    weightPct: 5,
    questionTarget: "~2-3 soru",
  },
  teknik: {
    label: "Teknik Güvenlik ve İş Hijyeni",
    shortLabel: "Teknik & Hijyen",
    weightPct: 5,
    questionTarget: "~2-3 soru",
  },
};

export interface LessonTableBlock {
  title: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonCallout {
  kind: "exam-tip" | "update-2026" | "clinical-case" | "warning";
  title: string;
  body: string;
}

export interface LearningGoal {
  id: string;
  title: string;
}

export interface Topic {
  id: string; // e.g. "M01-T01"
  chapterId: string; // e.g. "ch-01"
  title: string;
  subtitle: string;
  category: ExamCategory;
  readingMinutes: number;
  examYield: "Çok Yüksek" | "Yüksek" | "Orta";
  summary: string;
  paragraphs: string[];
  keyPoints: string[];
  tables?: LessonTableBlock[];
  callouts?: LessonCallout[];
  goals: LearningGoal[];
}

export interface Chapter {
  id: string; // "ch-01" .. "ch-12"
  number: string; // "01" .. "12"
  title: string;
  subtitle: string;
  category: ExamCategory;
  examWeightLabel: string;
  description: string;
}

export type QuestionTag =
  | "Özgün sınav sorusu"
  | "2025-2026 Mevzuat Güncel"
  | "Klinik Vaka"
  | "Sayısal Hesaplama"
  | "Toksikoloji & Biyobelirteç";

export interface Question {
  id: string;
  chapterId: string;
  topicId: string;
  goalId?: string;
  goalTitle: string;
  category: ExamCategory;
  difficulty: "Temel" | "Orta" | "Sınav Düzeyi";
  tag: QuestionTag;
  stem: string;
  options: [string, string, string, string, string]; // A, B, C, D, E (GAZİÖDM 5-option format)
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  legalOrClinicalRef: string;
}

export type ConfidenceLevel = "none" | "low" | "high" | "certain";

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  none: "Henüz emin değilim",
  low: "Biraz eminim",
  high: "Oldukça eminim",
  certain: "Çok eminim",
};

export type TopicMastery = "learning" | "review" | "ready";

export const MASTERY_LABELS: Record<TopicMastery, string> = {
  learning: "Yeni öğreniyorum",
  review: "Tekrar etmeliyim",
  ready: "Sınava hazırım",
};

export interface AttemptRecord {
  id: string;
  questionId: string;
  chapterId: string;
  topicId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  confidence: ConfidenceLevel;
  timestamp: string;
  source: "study" | "exam" | "path";
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  detail: string;
  category:
    | "Süreler & Sayılar"
    | "Toksikoloji & Biyobelirteç"
    | "Pnömokonyoz & Klinik"
    | "Mevzuat & 2026"
    | "Sınır Değerler";
  chapterId: string;
  topicId: string;
}

export interface CardSRS {
  ease: number;
  intervalDays: number;
  reps: number;
  nextDue: string; // ISO date YYYY-MM-DD
  starred?: boolean;
  lastReviewedAt?: string;
}

export interface ComparisonItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ExamCategory;
  relatedTopicIds: string[];
  columns: string[];
  rows: string[][];
  examTrap: string;
  mnemonic?: string;
}

export interface MockExamDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  durationMinutes: number;
  questionIds: string[];
  badge: string;
}

export interface MockExamResult {
  id: string;
  examId: string;
  examTitle: string;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  score: number; // out of 100
  passed: boolean; // >= 70
  answers: Record<string, number | null>;
}

export interface UserNote {
  id: string;
  topicId: string;
  content: string;
  updatedAt: string;
}

export interface StudyPreferences {
  dailyMinutes: number;
  dailyXpGoal: number;
  preferredTime: string;
  examDate: string; // "2026-12-13"
  suggestShorterForNew: boolean;
  readerFontSize: "normal" | "large" | "xlarge";
  readerLineHeight: "normal" | "relaxed";
}

export interface UserProfile {
  username: string;
  email?: string;
  name: string;
  title: string;
}

export interface SummaryQuizProgress {
  position: number;
  answers: Record<string, number>;
}

export interface UserProgressState {
  profile: UserProfile | null;
  readTopicIds: string[];
  readSummarySlugs: string[];
  summaryQuizzes: Record<string, SummaryQuizProgress>;
  xpAwardedTopicIds?: string[];
  topicMastery: Record<string, TopicMastery>;
  bookmarks: string[]; // topicIds
  notes: UserNote[];
  attempts: AttemptRecord[];
  cardSRS: Record<string, CardSRS>;
  mockResults: MockExamResult[];
  lastTopicId: string;
  xp: number;
  todayXp: number;
  todayMinutes: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  completedPathNodes: string[];
  preferences: StudyPreferences;
}
