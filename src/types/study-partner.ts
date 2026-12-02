/** How much the study partner helps with a question that matches set work. */
export type AiHelpLevel = "OFF" | "HINTS" | "FULL";

export type AiAssessmentKind = "ASSIGNMENT" | "QUIZ" | "EXAM";

export interface StudyPartnerSettings {
  defaultHelpLevel: AiHelpLevel;
  dailyQuestionLimit: number;
}

export interface MatchedAssessment {
  kind: AiAssessmentKind;
  id: string;
  title: string;
}

/** One question a student asked, as a teacher sees it. */
export interface StudentAsk {
  id: string;
  question: string;
  answer: string;
  flagged: boolean;
  helpLevel: AiHelpLevel | null;
  matchKind: AiAssessmentKind | null;
  matchId: string | null;
  matchTitle: string | null;
  createdAt: string;
  user: { id: string; firstName: string; lastName: string };
  lesson: { id: string; title: string } | null;
  subject: { id: string; name: string } | null;
}

export interface StudentAsksFilter {
  flaggedOnly: boolean;
  page: number;
}
