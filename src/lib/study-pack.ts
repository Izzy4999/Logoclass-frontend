import type { LessonTranscript, StudyPackStatus } from "@/types/study-pack";

export const STUDY_PACK_QUERY_KEY = (lessonId: string) => ["lesson-study-pack", lessonId] as const;
/** The AI job runs every minute; check back at this pace while a pack is being written. */
export const STUDY_PACK_POLL_MS = 30_000;

export const STUDY_PACK_STATUS_TEXT: Record<StudyPackStatus, string> = {
  PENDING: "Being written",
  READY: "Ready",
  FAILED: "Could not be written",
};

export const STUDY_PACK_FAILURE_TEXT: Record<string, string> = {
  CREDITS_EXHAUSTED: "The school has run out of AI credits. It continues once credits are topped up.",
  PROVIDER_ERROR: "The AI service did not answer. It will try again.",
  INVALID_OUTPUT: "The AI's answer could not be used.",
  NO_SOURCES: "There is nothing in this lesson the AI may read.",
};

export const studyPackFileName = (lessonTitle: string): string => `Study pack - ${lessonTitle}.json`;

/** Transcript lines containing every word of the filter, case-insensitive; classes with no match are dropped. */
export const filterTranscripts = (transcripts: LessonTranscript[], filter: string): LessonTranscript[] => {
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return transcripts;
  return transcripts
    .map((t) => ({
      ...t,
      lines: t.lines.filter((line) => {
        const text = line.text.toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((t) => t.lines.length > 0);
};
