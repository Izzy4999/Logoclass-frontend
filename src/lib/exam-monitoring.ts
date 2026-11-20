import type { ClientExamEventType, ExamEventType } from "@/types/exam";

export const EXAM_SESSION_HEADER = "X-Exam-Session";
/** Per tab, so a reload resumes quietly and a second tab has to take the session over. */
export const examSessionKey = (examId: string): string => `exam-session:${examId}`;

export const AUTOSAVE_DEBOUNCE_MS = 1_500;
export const COUNTDOWN_TICK_MS = 1_000;
export const COUNTDOWN_URGENT_SECONDS = 300;
export const INTEGRITY_ROW_HEIGHT = 52;
export const INTEGRITY_LIST_OVERSCAN = 8;
/** Signals seconds apart matter when reading a timeline. */
export const EVENT_TIME_FORMAT = "MMM d, HH:mm:ss";

export const EXAM_ERROR = {
  SESSION_REPLACED: "EXAM_SESSION_REPLACED",
  DEADLINE_PASSED: "EXAM_DEADLINE_PASSED",
  ATTEMPT_CLOSED: "EXAM_ATTEMPT_CLOSED",
} as const;

export const EXAM_QUERY_KEY = {
  ALL: ["exams"] as const,
  MINE: ["exams", "mine"] as const,
  session: (examId: string) => ["exams", examId, "session"] as const,
  attempts: (examId: string) => ["exams", examId, "attempts"] as const,
  integrity: (examId: string, attemptId: string) => ["exams", examId, "attempts", attemptId, "integrity"] as const,
};

export const examRoomPath = (examId: string): string => `/exams/${examId}/room`;
export const examAttemptsPath = (examId: string): string => `/exams/${examId}/attempts`;
export const attemptIntegrityPath = (examId: string, attemptId: string): string =>
  `/exams/${examId}/attempts/${attemptId}`;

export const EXAM_EVENT_LABEL: Record<ExamEventType, string> = {
  SESSION_STARTED: "Started the exam",
  SESSION_TAKEN_OVER: "Opened in another tab or device",
  FULLSCREEN_EXIT: "Left fullscreen",
  TAB_HIDDEN: "Switched away from the tab",
  MOUSE_LEFT_WINDOW: "Mouse left the window",
  LATE_ANSWER_REFUSED: "Answer refused after the deadline",
  AUTO_SUBMITTED: "Submitted by the server at the deadline",
};

export const VIOLATION_TYPES: ReadonlySet<ExamEventType> = new Set<ExamEventType>([
  "FULLSCREEN_EXIT",
  "TAB_HIDDEN",
  "MOUSE_LEFT_WINDOW",
  "SESSION_TAKEN_OVER",
  "LATE_ANSWER_REFUSED",
]);

export const CLIENT_EVENT: Record<ClientExamEventType, ClientExamEventType> = {
  FULLSCREEN_EXIT: "FULLSCREEN_EXIT",
  TAB_HIDDEN: "TAB_HIDDEN",
  MOUSE_LEFT_WINDOW: "MOUSE_LEFT_WINDOW",
};

export const MONITORING_CAVEAT =
  "These signals come from the student's browser. A browser can be made to fake or hide them, and a slow connection or a pop-up can cause them by accident. Treat them as something to talk through with the student, not as proof of cheating. Nothing here changes the score.";

export const MONITORING_STUDENT_NOTICE = [
  "Your exam runs in fullscreen. Leaving fullscreen, switching to another tab or window, and moving the mouse out of the window are recorded for your teacher.",
  "Your IP address and the type of device and browser you use are recorded too.",
  "If you open this exam in another tab or device, that one takes over and this is recorded.",
  "The timer is kept by the school's server. When time runs out, your saved answers are submitted.",
];

export const MONITORING_SETTING_HINT =
  "Students see what is recorded before they start. Teachers see it on each attempt as evidence to review, never as an automatic penalty.";
