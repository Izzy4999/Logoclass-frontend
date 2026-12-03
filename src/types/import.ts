import type { Permission } from "@/types/role";

export type ImportKind = "staff" | "subjects" | "classes" | "subject-teachers" | "students" | "guardians";

export interface ImportProblem {
  line: number;
  field: string;
  message: string;
}

export interface ImportCheck {
  kind: ImportKind;
  totalRows: number;
  validRows: number;
  problems: ImportProblem[];
  preview: Record<string, string>[];
  reportCsv: string | null;
}

export interface ImportResult {
  created: number;
}

export interface ImportKindSpec {
  label: string;
  description: string;
  required: readonly string[];
  optional: readonly string[];
  /** Subjects and classes are academic setup, so they need the class-management permission instead of user management. */
  permission: Permission;
}
