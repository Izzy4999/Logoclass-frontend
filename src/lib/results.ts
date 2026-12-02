import type { Permission } from "@/types/role";
import type { ResultSheetStatus, ScoreStatus } from "@/types/result";

export const RESULTS_QUERY_KEY = {
  COMPONENTS: ["assessment-components"],
  GRADE_SCALE: ["grade-scale"],
  SHEETS: ["result-sheets"],
  GRID: ["result-sheets", "grid"],
  TERM_REPORTS: ["term-reports"],
  MY_REPORTS: ["term-reports", "me"],
} as const;

export const RESULTS_ROUTE = {
  SETUP: "/results/setup",
  ENTRY: "/results",
  MINE: "/my-results",
} as const;

/** Staff who read result sheets; the API's RESULTS_READERS. */
export const RESULTS_READER_PERMISSIONS: Permission[] = [
  "VIEW_RESULTS",
  "MANAGE_RESULTS",
  "APPROVE_RESULTS",
  "PUBLISH_RESULTS",
  "CORRECT_RESULTS",
];

export const RESULTS_STAFF_PERMISSIONS: Permission[] = ["ENTER_RESULTS", ...RESULTS_READER_PERMISSIONS];

export const SHEET_STATUS_LABEL: Record<ResultSheetStatus, string> = {
  DRAFT: "Draft",
  APPROVED: "Approved",
  PUBLISHED: "Published",
};

export const SHEET_STATUS_STYLE: Record<ResultSheetStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-700",
  APPROVED: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  PUBLISHED: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
};

/** What a teacher types in a score cell for a component that has no mark. */
export const SCORE_CELL_CODE: Record<Exclude<ScoreStatus, "SCORED">, string> = {
  ABSENT: "ABS",
  EXEMPT: "EX",
};

export const SCORE_STATUS_OPTIONS: { value: ScoreStatus; label: string }[] = [
  { value: "SCORED", label: "Scored" },
  { value: "ABSENT", label: "Absent (counts 0)" },
  { value: "EXEMPT", label: "Exempt (left out of the total)" },
];

/** Decimal with at most two places, as the API accepts it. */
export const DECIMAL_2DP = /^\d{1,4}(\.\d{1,2})?$/;

export const WEIGHTS_WHOLE = 100;
export const GRID_PAGE_SIZE = 50;
export const MAX_COMMENT_LENGTH = 600;
export const MAX_REASON_LENGTH = 500;
export const MAX_GRADE_BANDS = 20;

/** 1st, 2nd, 3rd, 4th … 11th, 12th, 13th, 21st. */
export const ordinal = (n: number): string => {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
};

export const reportCardFileName = (card: { termName: string; academicYearName: string }): string =>
  `Report card ${card.termName} ${card.academicYearName}.pdf`;
