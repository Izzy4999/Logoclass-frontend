import type { PaginationParams } from "@/types/api";
import type { AiHelpLevel } from "@/types/study-partner";
export type AssignmentStatus = "DRAFT" | "PUBLISHED" | "CLOSED";
export type SubmissionStatus = "SUBMITTED" | "GRADED";

export interface Assignment {
  /** Study partner help for questions matching this work; null = the school default. */
  aiHelpLevel?: AiHelpLevel | null;
  id: string;
  title: string;
  description: string | null;
  classId: string;
  lessonId: string | null;
  termId: string | null;
  dueDate: string | null;
  totalMarks: number | null;
  status: AssignmentStatus;
  submissionCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  student: { id: string; firstName: string; lastName: string };
  fileUrls: string[];
  grade: number | null;
  feedback: string | null;
  status: SubmissionStatus;
  submittedAt: string;
  gradedAt: string | null;
}

/** The caller's own submission, as the student routes return it (no student block). */
export type MySubmission = Omit<AssignmentSubmission, "student">;

/** A published assignment in one of the caller's classes, with their own submission. */
export interface MyAssignment {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  totalMarks: number | null;
  status: AssignmentStatus;
  lessonId: string | null;
  class: { id: string; name: string };
  mySubmission: MySubmission | null;
  createdAt: string;
  updatedAt: string;
}

/** The student list takes paging only; the API rejects any other query field. */
export type MyAssignmentsParams = Pick<PaginationParams, "page" | "limit">;
