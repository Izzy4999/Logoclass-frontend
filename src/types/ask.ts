import type { AiSourceKind } from "@/types/ai-index";

export type AskTarget = "lesson" | "subject";

/** A source the answer cites as [n], with the class moment or the page it came from. */
export interface AskCitation {
  n: number;
  kind: AiSourceKind;
  liveClassId: string | null;
  materialId: string | null;
  title: string;
  startSeconds: number | null;
  page: number | null;
}

export interface AskAnswer {
  id: string;
  answer: string;
  mode: "whole-lesson" | "search";
  citations: AskCitation[];
  toolsUsed: string[];
}
