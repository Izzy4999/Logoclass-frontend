export type AcademicStanding = "GOOD_STANDING" | "PROBATION" | "NOT_GRADED";

export interface RecordCourse {
  subjectId: string;
  code: string | null;
  name: string;
  creditUnits: number | null;
  total: string | null;
  grade: string | null;
  gradePoint: string | null;
  counted: boolean;
}

export interface RecordSemester {
  term: { id: string; name: string; order: number };
  academicYear: { id: string; name: string };
  courses: RecordCourse[];
  creditsAttempted: number;
  creditsEarned: number;
  gpa: string | null;
  cgpa: string | null;
  standing: AcademicStanding;
}

export interface AcademicRecord {
  school: { name: string };
  student: { id: string; firstName: string; lastName: string; admissionNumber: string | null };
  semesters: RecordSemester[];
  creditsAttempted: number;
  creditsEarned: number;
  cgpa: string | null;
  standing: AcademicStanding;
  minGoodStandingCgpa: string;
}

export interface TranscriptSummary {
  id: string;
  studentId: string;
  version: number;
  reason: string | null;
  issuedAt: string;
  cgpa: string | null;
  issuedBy: { id: string; firstName: string; lastName: string };
}

export interface Transcript extends TranscriptSummary {
  record: AcademicRecord;
}

export interface StandingRule {
  minGoodStandingCgpa: string;
}

export interface IssueTranscriptInput {
  studentId: string;
  reason?: string;
}
