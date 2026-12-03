import type { UnlockRule } from "@/types/academy";
export type InstitutionType = "SCHOOL" | "UNIVERSITY" | "ACADEMY";

export interface LabelPair {
  singular: string;
  plural: string;
}

/** The words a school uses on its screens; set by its institution template and editable in Academic setup. */
export interface SchoolLabels {
  level: LabelPair;
  class: LabelPair;
  subject: LabelPair;
  term: LabelPair;
  /** Suggested type name for each depth of the units tree. */
  units: string[];
  /** Suggested type name for each depth of a curriculum tree. */
  curriculum: string[];
}

export type SchoolStageKey = "NURSERY" | "PRIMARY" | "JUNIOR_SECONDARY" | "SENIOR_SECONDARY";

/** A run of levels a school may offer, such as Primary 1 to 6. */
export interface SchoolStage {
  key: SchoolStageKey;
  name: string;
  levels: string[];
}

export interface InstitutionTemplate {
  type: InstitutionType;
  name: string;
  description: string;
  labels: SchoolLabels;
  levels: string[];
  /** Only the school template has stages; its levels come from the ticked ones. */
  stages?: SchoolStage[];
}

export interface ApplyTemplateInput {
  type: InstitutionType;
  stages?: SchoolStageKey[];
}

export interface AppliedTemplate {
  institutionType: InstitutionType;
  labels: SchoolLabels;
  levelsCreated: number;
  coursesCreated: number;
}

export interface UnitSummary {
  id: string;
  name: string;
  typeLabel: string;
}

export interface AcademicUnit {
  id: string;
  parentId: string | null;
  name: string;
  code: string | null;
  typeLabel: string;
  order: number;
  _count: {
    children: number;
    gradeLevels: number;
    subjects: number;
    classes: number;
    curriculumNodes: number;
  };
}

export interface AcademicUnitInput {
  parentId?: string | null;
  name: string;
  code?: string | null;
  typeLabel: string;
}

export interface CurriculumOwner {
  subjectId?: string;
  unitId?: string;
}

export interface CurriculumNode {
  id: string;
  subjectId: string | null;
  unitId: string | null;
  parentId: string | null;
  title: string;
  typeLabel: string;
  order: number;
  unlockRule?: UnlockRule;
  unlockAt?: string | null;
  unlockAfterDays?: number | null;
  unlockMinScore?: string | null;
  _count: { children: number; lessons: number };
}

export interface CurriculumNodeInput extends CurriculumOwner {
  parentId?: string;
  title: string;
  typeLabel: string;
}

export interface CurriculumLessonInput {
  curriculumNodeId: string;
  title: string;
  description?: string;
  isPublished: boolean;
}

/** A node of any tree with its children attached, for rendering. */
export type TreeItem<T> = T & { depth: number; children: TreeItem<T>[] };

export interface DefaultSubject {
  name: string;
  category: "CORE" | "ELECTIVE";
  /** Limits the subject to these levels of its stage, e.g. Primary 4 to 6. */
  levels?: string[];
}

export interface GradeBandPreset {
  key: string;
  name: string;
  bands: { grade: string; minScore: number; remark: string }[];
}

export interface AssessmentComponentInput {
  name: string;
  maxScore: number;
  weight: number;
}

export interface QuickSetupDefaults {
  stages: SchoolStage[];
  subjects: Record<SchoolStageKey, DefaultSubject[]>;
  gradePresets: GradeBandPreset[];
  components: AssessmentComponentInput[];
  arms: string[];
  termNames: string[];
}

export interface QuickSetupInput {
  stages: SchoolStageKey[];
  arms: string[];
  subjects: { stage: SchoolStageKey; name: string; category: "CORE" | "ELECTIVE"; levels?: string[] }[];
  academicYear?: {
    name: string;
    startDate: string;
    endDate: string;
    terms: { name: string; startDate: string; endDate: string }[];
    currentTerm: number;
  };
  gradePreset?: string;
  components?: AssessmentComponentInput[];
}

export interface QuickSetupResult {
  levelsCreated: number;
  classesCreated: number;
  subjectsCreated: number;
  termsCreated: number;
  gradeBandsCreated: number;
  componentsCreated: number;
}
