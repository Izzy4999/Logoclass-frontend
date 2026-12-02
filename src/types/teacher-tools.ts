import type { QuestionType } from "@/types/quiz";

export interface LessonNote {
  lessonId: string;
  content: string | null;
  updatedAt: string | null;
}

export interface AiDraft {
  draft: string;
}

export interface BankQuestion {
  id: string;
  subjectId: string | null;
  lessonId: string | null;
  type: QuestionType;
  question: string;
  options: string[] | null;
  answer: string;
  explanation: string | null;
  marks: number;
  model: string | null;
  createdAt: string;
}

export interface GenerateQuestionsInput {
  lessonId: string;
  type: QuestionType;
  count: number;
}

export type BankQuestionEdit = Partial<Pick<BankQuestion, "question" | "answer" | "explanation" | "marks">> & {
  options?: string[];
};

export interface ReportCommentTarget {
  classId: string;
  termId: string;
  studentId: string;
}
