import type { InstitutionType, SchoolLabels } from "@/types/academic";

export const ACADEMIC_QUERY_KEY = {
  TENANT_ME: ["tenant-me"],
  TEMPLATES: ["academic-templates"],
  UNITS: ["academic-units"],
  CURRICULUM: ["curriculum-nodes"],
  GRADE_LEVELS: ["grade-levels"],
  CLASSES: ["classes"],
  SUBJECTS: ["subjects"],
  LESSONS: ["lessons"],
  QUICK_SETUP_DEFAULTS: ["quick-setup-defaults"],
} as const;

/** What every school saw before institution types existed; shown until the school's own labels load. */
export const DEFAULT_LABELS: SchoolLabels = {
  level: { singular: "Grade level", plural: "Grade levels" },
  class: { singular: "Class", plural: "Classes" },
  subject: { singular: "Subject", plural: "Subjects" },
  term: { singular: "Term", plural: "Terms" },
  units: ["Section"],
  curriculum: ["Topic", "Sub-topic"],
};

export const INSTITUTION = {
  SCHOOL: "SCHOOL",
  UNIVERSITY: "UNIVERSITY",
  ACADEMY: "ACADEMY",
} as const satisfies Record<InstitutionType, InstitutionType>;

export const INSTITUTION_TYPE_LABEL: Record<InstitutionType, string> = {
  SCHOOL: "School",
  UNIVERSITY: "University",
  ACADEMY: "Academy",
};

export const LABEL_KEYS = ["level", "class", "subject", "term"] as const;

export const LABEL_KEY_DESCRIPTION: Record<(typeof LABEL_KEYS)[number], string> = {
  level: "Year of study: Primary 4, SS1, 100 Level",
  class: "Group of students: SS1A, Group B, Cohort 3",
  subject: "What is taught: Mathematics, CSC 101",
  term: "Part of the year: Term 1, First Semester",
};

/** What happens to students enrolled in a level when the level is deleted. */
export const GRADE_DELETE_STUDENTS = {
  UNENROL: "unenrol",
  DELETE: "delete",
} as const;

export const CLASS_STATUS = {
  UPCOMING: "UPCOMING",
  RUNNING: "RUNNING",
  COMPLETED: "COMPLETED",
} as const;

export const CLASS_STATUS_OPTIONS = [
  { value: CLASS_STATUS.UPCOMING, label: "Upcoming" },
  { value: CLASS_STATUS.RUNNING, label: "Running" },
  { value: CLASS_STATUS.COMPLETED, label: "Completed" },
] as const;

export const SUBJECT_CATEGORY = {
  CORE: "CORE",
  ELECTIVE: "ELECTIVE",
} as const;

export const SUBJECT_CATEGORY_OPTIONS = [
  { value: SUBJECT_CATEGORY.CORE, label: "Core" },
  { value: SUBJECT_CATEGORY.ELECTIVE, label: "Elective" },
] as const;

/** A class or curriculum attaches to a programme in every institution type; the word is fixed, the unit can be any node. */
export const PROGRAMME_LABEL = "Programme";

export const MAX_CREDIT_UNITS = 30;
export const LIST_PAGE_SIZE = 20;
export const OPTION_LIST_LIMIT = 100;

/** Type name suggested for a new node at this depth; the last name repeats below the deepest level given. */
export const suggestedTypeLabel = (names: string[], depth: number): string =>
  names[Math.min(depth, names.length - 1)] ?? "";

/** Comma-separated input to a clean list of names, and back. */
export const parseNameList = (value: string): string[] =>
  value.split(",").map((name) => name.trim()).filter(Boolean);

export const formatNameList = (names: string[]): string => names.join(", ");

/** "6 levels and 6 general courses added", or nothing when the template added neither. */
export const appliedTemplateDetail = (levels: number, courses: number): string | undefined => {
  const parts = [levels > 0 && `${levels} levels`, courses > 0 && `${courses} general courses`].filter(Boolean);
  return parts.length > 0 ? `${parts.join(" and ")} added` : undefined;
};
