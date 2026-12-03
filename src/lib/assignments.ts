import type { MySubmission } from "@/types/assignment";

export const MANAGE_ASSIGNMENTS = "MANAGE_ASSIGNMENTS" as const;

export const ASSIGNMENT_QUERY_KEY = {
  MINE: ["assignments", "mine"],
  mine: (params: object) => ["assignments", "mine", params],
  myAssignment: (id: string) => ["assignments", "mine", id],
  mySubmission: (id: string) => ["assignments", id, "my-submission"],
} as const;

export const DASHBOARD_ASSIGNMENT_LIMIT = 5;

export const ASSIGNMENT_LOAD_FALLBACK = "The server did not answer. Try again in a moment.";

/** What a student sees for their own work on an assignment. */
export const mySubmissionLabel = (submission: MySubmission | null, totalMarks: number | null): string => {
  if (!submission) return "To do";
  if (submission.status !== "GRADED") return "Submitted";
  return totalMarks === null ? `Graded: ${submission.grade ?? 0}` : `Graded: ${submission.grade ?? 0}/${totalMarks}`;
};

export const mySubmissionTone = (submission: MySubmission | null): string => {
  if (!submission) return "bg-orange-100 text-orange-700";
  return submission.status === "GRADED" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700";
};
