import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import type { ImportKind, ImportKindSpec } from "@/types/import";

export const IMPORT_ROUTE = "/imports";

/** Mirrors the API: 512 KB and 1,000 rows below the header. */
export const IMPORT_LIMITS = {
  MAX_FILE_BYTES: 512 * 1024,
  MAX_ROWS: 1000,
} as const;

/** Roots of the existing users and guardians query keys, refreshed after an import. */
export const USERS_QUERY_ROOT = ["users"] as const;
export const GUARDIANS_QUERY_ROOT = ["guardians"] as const;

export const IMPORT_FILE_EXTENSION = /\.(xlsx|csv)$/i;
export const IMPORT_FILE_ACCEPT = ".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
export const CSV_MIME = "text/csv;charset=utf-8";

/** Each kind's dropdowns read what the kinds before it created: staff teach classes, classes hold students. */
export const IMPORT_KIND_ORDER: readonly ImportKind[] = ["staff", "subjects", "classes", "subject-teachers", "students", "guardians"];

/** Lists refreshed after an import of each kind. */
export const IMPORTED_LIST_KEYS: Record<ImportKind, readonly string[]> = {
  staff: USERS_QUERY_ROOT,
  subjects: ACADEMIC_QUERY_KEY.SUBJECTS,
  classes: ACADEMIC_QUERY_KEY.CLASSES,
  "subject-teachers": ACADEMIC_QUERY_KEY.CLASSES,
  students: USERS_QUERY_ROOT,
  guardians: GUARDIANS_QUERY_ROOT,
};

export const IMPORT_KINDS: Record<ImportKind, ImportKindSpec> = {
  subjects: {
    label: "Subjects",
    description: "One row per subject. Leave the level blank for a subject taught at every level.",
    required: ["name"],
    optional: ["code", "level", "category", "description"],
    permission: "MANAGE_CLASSES",
  },
  classes: {
    label: "Classes",
    description: "One row per class arm, such as JSS 1A. The class teacher must already be on your staff list.",
    required: ["name", "class_teacher_email"],
    optional: ["level", "section"],
    permission: "MANAGE_CLASSES",
  },
  "subject-teachers": {
    label: "Subject teachers",
    description: "Who teaches each subject to each class, one teacher per class and subject. Import staff, subjects and classes first.",
    required: ["teacher_email", "class", "subject"],
    optional: [],
    permission: "MANAGE_CLASSES",
  },
  students: {
    label: "Students",
    description:
      "Pupils get a Student account and an email to choose their password. Add a guardian on the same row if you like: brothers and sisters with the same guardian email share one guardian, who gets one invitation.",
    required: ["first_name", "last_name", "email"],
    optional: [
      "admission_number",
      "phone",
      "class",
      "guardian_first_name",
      "guardian_last_name",
      "guardian_email",
      "guardian_phone",
      "guardian_relationship",
    ],
    permission: "MANAGE_USERS",
  },
  staff: {
    label: "Staff",
    description: "Each row names one of your school's roles, such as Teacher. Staff get an email to choose their password.",
    required: ["first_name", "last_name", "email", "role"],
    optional: ["phone"],
    permission: "MANAGE_USERS",
  },
  guardians: {
    label: "Guardians",
    description: "Each row names a pupil by admission number. Guardians get an invitation and appear as pending until they confirm.",
    required: ["student_admission_number", "first_name", "last_name", "email", "relationship"],
    optional: ["phone"],
    permission: "MANAGE_USERS",
  },
};

export const templateFileName = (kind: ImportKind): string => `logoclass-${kind}-template.xlsx`;
export const reportFileName = (kind: ImportKind): string => `logoclass-${kind}-import-problems.csv`;

export const formatBytes = (bytes: number): string => `${Math.round(bytes / 1024)} KB`;
