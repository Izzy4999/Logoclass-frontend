import type { AiAssessmentKind, AiHelpLevel } from "@/types/study-partner";

export const STUDY_PARTNER_QUESTIONS_ROUTE = "/study-partner/questions";
export const DAILY_LIMIT_MAX = 500;
export const STUDENT_ASKS_PAGE_SIZE = 20;

export const HELP_LEVELS: readonly AiHelpLevel[] = ["OFF", "HINTS", "FULL"];

export const HELP_LEVEL_LABEL: Record<AiHelpLevel, string> = {
  OFF: "Off",
  HINTS: "Hints only",
  FULL: "Full help",
};

export const ASSESSMENT_KIND_LABEL: Record<AiAssessmentKind, string> = {
  ASSIGNMENT: "Assignment",
  QUIZ: "Quiz",
  EXAM: "Exam",
};

/** The API collection each kind of set work lives under. */
export const ASSESSMENT_KIND_PATH: Record<AiAssessmentKind, string> = {
  ASSIGNMENT: "assignments",
  QUIZ: "quizzes",
  EXAM: "exams",
};

/** The select's value for "use the school default", since a select cannot hold null. */
export const SCHOOL_DEFAULT_OPTION = "DEFAULT";
