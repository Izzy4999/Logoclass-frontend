import type { AiHelpLevel } from "@/types/study-partner";
export type ExamStatus = "DRAFT" | "SCHEDULED" | "WAITING" | "LIVE" | "GRADING" | "PUBLISHED" | "CANCELLED";

export interface ExamQuestion {
  id: string;
  examId: string;
  type: "MCQ" | "TRUE_FALSE" | "SHORT_ANSWER";
  question: string;
  options: string[] | null;
  answer: string;
  marks: number;
  order: number;
}

export interface ExamParticipant {
  id: string;
  student: { id: string; firstName: string; lastName: string };
  status: "PRESENT" | "ABSENT" | "SUBMITTED";
  joinedRoomAt: string | null;
}

export interface Exam {
  /** Study partner help for questions matching this work; null = the school default. */
  aiHelpLevel?: AiHelpLevel | null;
  id: string;
  classId: string | null;
  termId: string | null;
  title: string;
  description: string | null;
  instructions: string | null;
  totalMarks: number;
  passMark: number | null;
  duration: number;
  scheduledAt: string;
  roomOpenMinutesBefore: number;
  isMakeup: boolean;
  randomiseQuestions: boolean;
  randomiseOptions: boolean;
  publishResults: boolean;
  monitored: boolean;
  questionsPerAttempt: number | null;
  status: ExamStatus;
  startedAt: string | null;
  endedAt: string | null;
  participantCount?: number;
  questionCount?: number;
  questions?: ExamQuestion[];
  participants?: ExamParticipant[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  studentId: string;
  answers: Record<string, string>;
  autoScore: number;
  manualScore: number | null;
  totalScore: number;
  status: ExamAttemptStatus;
  submittedAt: string | null;
  gradedAt: string | null;
  teacherNotes: string | null;
}

export type ExamAttemptStatus = "IN_PROGRESS" | "SUBMITTED" | "GRADING" | "GRADED";

export type ExamEventType =
  | "SESSION_STARTED"
  | "SESSION_TAKEN_OVER"
  | "FULLSCREEN_EXIT"
  | "TAB_HIDDEN"
  | "MOUSE_LEFT_WINDOW"
  | "LATE_ANSWER_REFUSED"
  | "AUTO_SUBMITTED";

/** Signals the browser reports; the server accepts only these from a client. */
export type ClientExamEventType = Extract<ExamEventType, "FULLSCREEN_EXIT" | "TAB_HIDDEN" | "MOUSE_LEFT_WINDOW">;

/** A question as the student sees it: never the correct answer. */
export interface StudentExamQuestion {
  id: string;
  type: ExamQuestion["type"];
  question: string;
  options: string[] | null;
  marks: number;
}

export interface ExamAttemptSession {
  attemptId: string;
  status: ExamAttemptStatus;
  sessionToken: string | null;
  startedAt: string;
  deadlineAt: string | null;
  serverTime: string;
  graceMs: number;
  monitored: boolean;
  questions: StudentExamQuestion[];
  answers: Record<string, string>;
}

export interface SavedAnswers {
  savedAt: string;
  deadlineAt: string | null;
  serverTime: string;
}

export interface MyExam {
  id: string;
  title: string;
  description: string | null;
  duration: number;
  scheduledAt: string;
  status: ExamStatus;
  monitored: boolean;
  totalMarks: number;
  attemptStatus: ExamAttemptStatus | null;
}

export interface ExamAttemptRow extends ExamAttempt {
  startedAt: string;
  violationCount: number;
  student: { id: string; firstName: string; lastName: string; email: string };
}

export interface IntegrityEvent {
  id: string;
  type: ExamEventType;
  createdAt: string;
  ip: string | null;
}

export interface IntegrityDevice {
  firstSeenAt: string;
  takeover: boolean;
  ip: string | null;
  browser: string | null;
  os: string | null;
  deviceType: string | null;
}

export interface AttemptIntegrity {
  attempt: {
    id: string;
    status: ExamAttemptStatus;
    startedAt: string;
    deadlineAt: string | null;
    submittedAt: string | null;
    autoScore: number | null;
    totalScore: number | null;
    student: { id: string; firstName: string; lastName: string };
  };
  violationCount: number;
  devices: IntegrityDevice[];
  events: IntegrityEvent[];
}
