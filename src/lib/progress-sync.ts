import { progressReducer, type StudyAction } from "@/lib/storage";
import type { UserProgressState } from "@/types/study";

export type ProgressAction = Exclude<StudyAction, { type: "LOGIN" | "LOGOUT" }>;

export interface ProgressChange {
  date: string;
  timestamp: string;
  action: ProgressAction;
}

export interface ProgressBatch {
  username: string;
  writer: string;
  first: number;
  changes: ProgressChange[];
}

export const PROGRESS_BATCH_SIZE = 100;

export function prepareProgressAction(state: UserProgressState, action: ProgressAction): ProgressAction {
  // Send the intended value so another tab making the same change has no effect on it.
  switch (action.type) {
    case "TOGGLE_READ_TOPIC":
      return { ...action, value: action.value ?? !state.readTopicIds.includes(action.topicId) };
    case "TOGGLE_READ_SUMMARY":
      return { ...action, value: action.value ?? !state.readSummarySlugs.includes(action.slug) };
    case "TOGGLE_BOOKMARK":
      return { ...action, value: action.value ?? !state.bookmarks.includes(action.topicId) };
    case "TOGGLE_STAR_CARD":
      return { ...action, value: action.value ?? !state.cardSRS[action.cardId]?.starred };
    case "DELETE_NOTE":
      return { ...action, topicId: state.notes.find(note => note.id === action.noteId)?.topicId };
    default:
      return action;
  }
}

export function applyProgressBatch(state: UserProgressState, batch: ProgressBatch): UserProgressState {
  return batch.changes.reduce((progress, change, index) => progressReducer(progress, change.action, {
    date: change.date,
    timestamp: change.timestamp,
    id: `${batch.writer}-${batch.first + index}`,
  }), state);
}
