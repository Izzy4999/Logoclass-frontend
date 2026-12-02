import type { AiIndexStatus } from "@/types/ai-index";

export const AI_SOURCES_QUERY_KEY = (lessonId: string) => ["lesson-ai-sources", lessonId] as const;
export const PASSAGE_SEARCH_QUERY_KEY = (lessonId: string, q: string) => ["lesson-passages", lessonId, q] as const;

/** The worker runs every minute; check back at this pace while something is queued. */
export const AI_SOURCES_POLL_MS = 30_000;
export const SEARCH_QUERY_MAX_CHARS = 500;

export const AI_STATUS_TEXT: Record<AiIndexStatus, string> = {
  PENDING: "Preparing",
  READY: "Searchable",
  FAILED: "Could not be prepared",
  UNSUPPORTED: "File type not readable",
};

const SECONDS_PER_MINUTE = 60;

/** 95 → "1:35", the way a video player shows a position. */
export const formatTimestamp = (seconds: number): string =>
  `${Math.floor(seconds / SECONDS_PER_MINUTE)}:${String(seconds % SECONDS_PER_MINUTE).padStart(2, "0")}`;
