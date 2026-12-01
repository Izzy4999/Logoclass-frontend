import type { AiSourceKind } from "@/types/ai-index";
import type { AiHelpLevel, MatchedAssessment } from "@/types/study-partner";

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
  /** "refused": the question matched set work whose help is switched off, so no AI answered. */
  mode: "whole-lesson" | "search" | "refused";
  citations: AskCitation[];
  toolsUsed: string[];
  /** Help applied because the question matched open set work; null when it matched none. */
  helpLevel: AiHelpLevel | null;
  matched: MatchedAssessment | null;
  /** Why the study partner is helping less. */
  notice: string | null;
}
