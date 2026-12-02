import type { FeeLock } from "./payment";
export type ScoreStatus = "SCORED" | "ABSENT" | "EXEMPT";
export type ResultSheetStatus = "DRAFT" | "APPROVED" | "PUBLISHED";

export interface AssessmentComponent {
  id: string;
  subjectId: string | null;
  name: string;
  /** Decimal strings, exactly as the API stores them. */
  maxScore: string;
  weight: string;
  order: number;
  retiredAt: string | null;
}

export interface ComponentSet {
  source: "SUBJECT" | "SCHOOL_DEFAULT";
  components: AssessmentComponent[];
  weightsTotal: string;
}

export interface AssessmentComponentInput {
  subjectId?: string;
  name: string;
  maxScore: string;
  weight: string;
  order?: number;
}

export interface GradeBand {
  id: string;
  grade: string;
  minScore: string;
  remark: string | null;
  gradePoint: string | null;
}

export interface GradeBandInput {
  grade: string;
  minScore: string;
  remark?: string;
  gradePoint?: string;
}

export interface ClassTermKey {
  classId: string;
  termId: string;
}

export interface SheetKey extends ClassTermKey {
  subjectId: string;
}

export interface ScoreValue {
  status: ScoreStatus;
  score: string | null;
}

export interface GridStudent {
  studentId: string;
  firstName: string;
  lastName: string;
  resultId: string | null;
  total: string | null;
  grade: string | null;
  position: number | null;
  scores: Record<string, ScoreValue>;
}

export interface ResultGrid {
  sheet: { id: string; status: ResultSheetStatus; approvedAt: string | null; publishedAt: string | null } | null;
  classId: string;
  className: string;
  subjectId: string;
  subjectName: string;
  termId: string;
  termName: string;
  components: Pick<AssessmentComponent, "id" | "name" | "maxScore" | "weight">[];
  weightsTotal: string;
  students: GridStudent[];
  canEdit: boolean;
}

export interface ScoreEntry {
  studentId: string;
  componentId: string;
  status: ScoreStatus;
  score?: string;
}

export interface SheetSummary {
  id: string;
  subjectId: string;
  subjectName: string;
  status: ResultSheetStatus;
  resultCount: number;
  approvedAt: string | null;
  publishedAt: string | null;
}

export interface CorrectionInput {
  resultId: string;
  componentId: string;
  status: ScoreStatus;
  score?: string;
  reason: string;
}

export interface TermReportSummary {
  studentId: string;
  firstName: string;
  lastName: string;
  reportId: string | null;
  teacherComment: string | null;
  principalComment: string | null;
  average: string | null;
  position: number | null;
  publishedAt: string | null;
}

export interface CommentsInput extends ClassTermKey {
  studentId: string;
  teacherComment?: string;
  principalComment?: string;
}

export interface ReportCardSubject {
  subjectName: string;
  components: { name: string; maxScore: string; status: ScoreStatus | null; score: string | null }[];
  total: string | null;
  grade: string | null;
  position: number | null;
}

export interface ReportCard {
  id: string;
  student: { id: string; firstName: string; lastName: string };
  className: string;
  termName: string;
  academicYearName: string;
  subjects: ReportCardSubject[];
  average: string | null;
  position: number | null;
  classSize: number;
  teacherComment: string | null;
  principalComment: string | null;
  gradeScale: { grade: string; minScore: string; remark: string | null }[];
  publishedAt: string | null;
  /** Set when the school gates report cards on fees and this term's are unpaid; the results are then withheld. */
  feeLock: FeeLock | null;
}
