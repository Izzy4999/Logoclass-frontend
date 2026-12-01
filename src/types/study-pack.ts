export type StudyPackStatus = "PENDING" | "READY" | "FAILED";

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  /** 0-based index of the correct option. */
  answerIndex: number;
  explanation: string;
}

export interface StudyPackContent {
  summary: string;
  keyPoints: string[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface TranscriptLine {
  startSeconds: number | null;
  endSeconds: number | null;
  text: string;
}

export interface LessonTranscript {
  liveClassId: string;
  title: string;
  lines: TranscriptLine[];
}

export interface StudyPackView {
  lessonId: string;
  /** null until the lesson has a transcript or AI-enabled material to write from. */
  status: StudyPackStatus | null;
  failureReason: string | null;
  generatedAt: string | null;
  /** The last good pack, kept while a new one is made. */
  pack: StudyPackContent | null;
  transcripts: LessonTranscript[];
}
