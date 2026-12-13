export const TEACHER_AUDIO_REVISION = "35";
export const TEACHER_AUDIO_VOICE = "04-erkek-sohbet";
const TEACHER_AUDIO_CONTENT_VERSION = "40";
const TEACHER_MP3_BASE_URL = process.env.NEXT_PUBLIC_TEACHER_MP3_BASE_URL?.trim().replace(/\/+$/, "");

export function teacherAudioUrl(collection: "lessons" | "summaries", id: string, format: "mp3" | "json") {
  const file = `${collection}/${encodeURIComponent(id)}.${format}`;
  if (format === "mp3" && TEACHER_MP3_BASE_URL) {
    return `${TEACHER_MP3_BASE_URL}/v${TEACHER_AUDIO_CONTENT_VERSION}/${file}`;
  }
  return `/audio/${file}?v=${TEACHER_AUDIO_CONTENT_VERSION}`;
}

export type WordTiming = [startMs: number, endMs: number];

export function findWordIndexAtMs(timings: readonly WordTiming[], ms: number): number {
  if (!timings.length || ms < 0) return -1;
  let lo = 0;
  let hi = timings.length - 1;
  let current = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (timings[mid][0] <= ms) {
      current = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  // Punctuation and other unspoken tokens can share a timestamp with a word.
  while (current >= 0 && timings[current][0] === timings[current][1]) current--;
  return current;
}
