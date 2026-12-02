export type AiIndexStatus = "PENDING" | "READY" | "FAILED" | "UNSUPPORTED";
export type AiSourceKind = "TRANSCRIPT" | "MATERIAL";

export interface LessonTranscriptSource {
  liveClassId: string;
  title: string;
  /** null until the worker queues the class. */
  status: AiIndexStatus | null;
}

export interface LessonMaterialSource {
  materialId: string;
  title: string;
  mimeType: string;
  aiUsable: boolean;
  status: AiIndexStatus | null;
}

export interface LessonAiSources {
  transcripts: LessonTranscriptSource[];
  materials: LessonMaterialSource[];
}

export interface AiUsage {
  materialId: string;
  aiUsable: boolean;
  status: AiIndexStatus | null;
}

export interface PassageHit {
  passageId: string;
  text: string;
  /** Seconds into the class, for transcript passages. */
  startSeconds: number | null;
  endSeconds: number | null;
  /** Page or slide, from 1, for material passages. */
  page: number | null;
  score: number;
  source: {
    kind: AiSourceKind;
    liveClassId: string | null;
    materialId: string | null;
    title: string;
  };
}

export interface PassageSearchResult {
  mode: "semantic" | "keyword";
  results: PassageHit[];
}
