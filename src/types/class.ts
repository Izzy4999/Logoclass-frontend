import type { CLASS_STATUS, GRADE_DELETE_STUDENTS, SUBJECT_CATEGORY } from "@/lib/academic";
import type { UnitSummary } from "@/types/academic";

export interface GradeLevel {
  id: string;
  name: string;
  order: number;
  description?: string | null;
  unit?: UnitSummary | null;
  classCount?: number;
  /** Enrolment records in this level, all years included */
  studentCount?: number;
}

export type GradeDeleteStudents = (typeof GRADE_DELETE_STUDENTS)[keyof typeof GRADE_DELETE_STUDENTS];

export type ClassStatus = (typeof CLASS_STATUS)[keyof typeof CLASS_STATUS];
export type SubjectCategory = (typeof SUBJECT_CATEGORY)[keyof typeof SUBJECT_CATEGORY];

export interface ClassSection {
  id: string;
  name: string;
  section: string | null;
  gradeLevel: GradeLevel | null;
  unit: UnitSummary | null;
  startDate: string | null;
  endDate: string | null;
  capacity: number | null;
  status: ClassStatus;
  teacher: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  /** Who teaches each subject to this class. */
  subjectTeachers?: { subject: string; teacher: string }[];
}

export interface Subject {
  id: string;
  name: string;
  code: string | null;
  description: string | null;
  gradeLevel: GradeLevel | null;
  unit: UnitSummary | null;
  creditUnits: number | null;
  category: SubjectCategory;
  enrollmentCount?: number;
}

export interface AcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  termCount?: number;
}

export interface Term {
  id: string;
  academicYearId: string;
  name: string;
  order: number;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  registrationOpensAt?: string | null;
  registrationClosesAt?: string | null;
  minCreditLoad?: number | null;
  maxCreditLoad?: number | null;
}

export interface StudentEnrollment {
  id: string;
  student: { id: string; firstName: string; lastName: string };
  gradeLevel: GradeLevel;
  classSection: ClassSection | null;
  programme: { id: string; name: string } | null;
  academicYear: AcademicYear;
  status: "ENROLLED" | "PROMOTED" | "REPEATED" | "GRADUATED" | "TRANSFERRED" | "WITHDRAWN";
  promotedAt: string | null;
  note: string | null;
}

export interface CourseEnrollment {
  id: string;
  student: { id: string; firstName: string; lastName: string };
  subject: Subject;
  academicYear: AcademicYear;
  term: Term | null;
  score: number | null;
  grade: string | null;
  isCarryover: boolean;
  status: "IN_PROGRESS" | "PASSED" | "FAILED" | "CARRYOVER";
}

export interface GradeLevelInput {
  name: string;
  description?: string;
  unitId?: string;
}

export interface SubjectInput {
  name: string;
  code?: string;
  description?: string;
  gradeLevelId?: string;
  unitId?: string;
  creditUnits?: number;
  category: SubjectCategory;
}

export interface ClassInput {
  name: string;
  section?: string;
  gradeLevelId?: string;
  unitId?: string;
  teacherId: string;
  startDate?: string;
  endDate?: string;
  capacity?: number;
  status: ClassStatus;
}
