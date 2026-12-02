import type { QuestionType } from "@/types/quiz";

export const LESSON_NOTE_MAX_CHARS = 20000;
export const MAX_GENERATED_QUESTIONS = 20;
export const DEFAULT_GENERATED_QUESTIONS = 5;
export const BANK_PAGE_SIZE = 10;

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  MCQ: "Multiple choice",
  TRUE_FALSE: "True or false",
  SHORT_ANSWER: "Short answer",
};

export const QUESTION_TYPES = Object.keys(QUESTION_TYPE_LABEL) as QuestionType[];

export const lessonNoteKey = (lessonId: string) => ["lesson-note", lessonId] as const;
export const QUESTION_BANK_KEY = "question-bank";
