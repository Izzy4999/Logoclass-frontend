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

export const CSV_EXTENSION = /\.csv$/i;
export const CSV_MIME = "text/csv;charset=utf-8";

export const IMPORT_KIND_ORDER: readonly ImportKind[] = ["students", "staff", "guardians"];

export const IMPORT_KINDS: Record<ImportKind, ImportKindSpec> = {
  students: {
    label: "Students",
    description: "Pupils get a Student account and an email to choose their password. A class is optional.",
    required: ["first_name", "last_name", "email"],
    optional: ["admission_number", "phone", "class"],
  },
  staff: {
    label: "Staff",
    description: "Each row names one of your school's roles, such as Teacher. Staff get an email to choose their password.",
    required: ["first_name", "last_name", "email", "role"],
    optional: ["phone"],
  },
  guardians: {
    label: "Guardians",
    description: "Each row names a pupil by admission number. Guardians get an invitation and appear as pending until they confirm.",
    required: ["student_admission_number", "first_name", "last_name", "email", "relationship"],
    optional: ["phone"],
  },
};

export const templateHeader = (kind: ImportKind): string =>
  [...IMPORT_KINDS[kind].required, ...IMPORT_KINDS[kind].optional].join(",");

export const templateFileName = (kind: ImportKind): string => `logoclass-${kind}-template.csv`;
export const reportFileName = (kind: ImportKind): string => `logoclass-${kind}-import-problems.csv`;

export const formatBytes = (bytes: number): string => `${Math.round(bytes / 1024)} KB`;
