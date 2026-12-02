export type DeliveryMode = "COHORT" | "ROLLING" | "SELF_PACED";
export type UnlockRule = "OPEN" | "SEQUENTIAL" | "ON_DATE" | "DAYS_AFTER_START" | "MIN_SCORE";
export type AcademyEnrolmentStatus = "ACTIVE" | "COMPLETED" | "WITHDRAWN";
export type AccessState = "NOT_STARTED" | "OPEN" | "ENDED";

export interface ProgrammeDelivery {
  unitId: string;
  mode: DeliveryMode;
  lengthDays: number | null;
  minLessonsPct: number;
  minAverageScore: number | null;
  minAttendancePct: number | null;
}

export interface ProgrammeDeliveryInput {
  mode: DeliveryMode;
  lengthDays?: number;
  minLessonsPct: number;
  minAverageScore?: number;
  minAttendancePct?: number;
}

export interface UnlockRuleInput {
  unlockRule: UnlockRule;
  unlockAt?: string;
  unlockAfterDays?: number;
  unlockMinScore?: number;
}

export interface AcademyEnrolment {
  id: string;
  unitId: string;
  classId: string | null;
  startedAt: string;
  accessEndsAt: string;
  lengthDays: number;
  status: AcademyEnrolmentStatus;
  completedAt: string | null;
  student: { id: string; firstName: string; lastName: string };
  class: { id: string; name: string } | null;
  certificate: { id: string; code: string; issuedAt: string } | null;
}

export interface MyAcademyEnrolment extends AcademyEnrolment {
  programme: { id: string; name: string };
}

export interface EnrolLearnerInput {
  unitId: string;
  studentId: string;
  classId?: string;
}

export interface LearnerModule {
  id: string;
  title: string;
  unlocked: boolean;
  reason: string | null;
  averageScore: number | null;
  lessons: { id: string; title: string; completed: boolean; quizScore: number | null }[];
}

export interface LearnerProgramme {
  enrolment: AcademyEnrolment;
  programme: { id: string; name: string; mode: DeliveryMode };
  access: AccessState;
  modules: LearnerModule[];
  completion: {
    lessonsPct: number;
    averageScore: number | null;
    attendancePct: number | null;
    met: boolean;
    rule: { minLessonsPct: number; minAverageScore: number | null; minAttendancePct: number | null };
  };
}

export interface Certificate {
  code: string;
  learnerName: string;
  programmeName: string;
  schoolName: string;
  issuedAt: string;
}
