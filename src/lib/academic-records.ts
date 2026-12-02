import type { AcademicStanding } from "@/types/academic-records";

export const ACADEMIC_RECORDS_ROUTE = {
  MINE: "/my-transcript",
  STAFF: "/transcripts",
  VIEW: "/transcripts/:id",
  view: (id: string) => `/transcripts/${id}`,
} as const;

export const ACADEMIC_RECORDS_QUERY_KEY = {
  MINE: ["academic-records", "me"] as const,
  student: (studentId: string) => ["academic-records", "students", studentId] as const,
  STANDING_RULE: ["academic-records", "standing-rule"] as const,
  MY_TRANSCRIPTS: ["transcripts", "me"] as const,
  transcripts: (studentId: string) => ["transcripts", "students", studentId] as const,
  transcript: (id: string) => ["transcripts", id] as const,
};

export const STANDING_LABEL: Record<AcademicStanding, string> = {
  GOOD_STANDING: "Good standing",
  PROBATION: "Probation",
  NOT_GRADED: "Not graded yet",
};

export const STANDING_STYLE: Record<AcademicStanding, string> = {
  GOOD_STANDING: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
  PROBATION: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  NOT_GRADED: "bg-slate-100 text-slate-700",
};

export const MAX_REISSUE_REASON = 500;
