import { z } from "zod";

import { CLASS_STATUS, GRADE_DELETE_STUDENTS, MAX_CREDIT_UNITS, SUBJECT_CATEGORY } from "@/lib/academic";

const NAME_MAX = 150;
const CODE_MAX = 20;
const TYPE_LABEL_MAX = 50;
const TITLE_MAX = 200;
const LABEL_MAX = 40;

const required = (what: string) => z.string().trim().min(1, `${what} is required`);

export const academicUnitSchema = z.object({
  name: required("Name").max(NAME_MAX),
  code: z.string().trim().max(CODE_MAX),
  typeLabel: required("Type").max(TYPE_LABEL_MAX),
});
export type AcademicUnitForm = z.infer<typeof academicUnitSchema>;

export const curriculumNodeSchema = z.object({
  title: required("Title").max(TITLE_MAX),
  typeLabel: required("Type").max(TYPE_LABEL_MAX),
});
export type CurriculumNodeForm = z.infer<typeof curriculumNodeSchema>;

export const curriculumLessonSchema = z.object({
  title: required("Title"),
  description: z.string().trim(),
  isPublished: z.boolean(),
});
export type CurriculumLessonForm = z.infer<typeof curriculumLessonSchema>;

const labelPair = z.object({
  singular: required("Singular").max(LABEL_MAX),
  plural: required("Plural").max(LABEL_MAX),
});

export const schoolLabelsSchema = z.object({
  level: labelPair,
  class: labelPair,
  subject: labelPair,
  term: labelPair,
  units: required("At least one unit type"),
  curriculum: required("At least one curriculum type"),
});
export type SchoolLabelsForm = z.infer<typeof schoolLabelsSchema>;

/** Number inputs arrive as strings; empty means "not set". */
const optionalWholeNumber = (min: number, max?: number) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d+$/.test(v), "Enter a whole number")
    .refine((v) => v === "" || Number(v) >= min, `Must be at least ${min}`)
    .refine((v) => v === "" || max === undefined || Number(v) <= max, `Must be at most ${max}`);

export const subjectSchema = z.object({
  name: required("Name").max(100),
  code: z.string().trim().max(CODE_MAX),
  description: z.string().trim().max(500),
  gradeLevelId: z.string(),
  unitId: z.string(),
  creditUnits: optionalWholeNumber(0, MAX_CREDIT_UNITS),
  category: z.enum([SUBJECT_CATEGORY.CORE, SUBJECT_CATEGORY.ELECTIVE]),
});
export type SubjectForm = z.infer<typeof subjectSchema>;

export const gradeLevelSchema = z.object({
  name: required("Name").max(50),
  description: z.string().trim().max(200),
  unitId: z.string(),
});
export type GradeLevelForm = z.infer<typeof gradeLevelSchema>;

export const classSchema = z
  .object({
    name: required("Name").max(100),
    section: z.string().trim().max(CODE_MAX),
    gradeLevelId: z.string(),
    unitId: z.string(),
    teacherId: required("Teacher"),
    startDate: z.string(),
    endDate: z.string(),
    capacity: optionalWholeNumber(1),
    status: z.enum([CLASS_STATUS.UPCOMING, CLASS_STATUS.RUNNING, CLASS_STATUS.COMPLETED]),
  })
  .refine((v) => !v.startDate || !v.endDate || v.endDate >= v.startDate, {
    message: "End date must be on or after the start date",
    path: ["endDate"],
  });
export type ClassForm = z.infer<typeof classSchema>;

export const schoolStagesSchema = z.object({
  stages: z.array(z.enum(["NURSERY", "PRIMARY", "JUNIOR_SECONDARY", "SENIOR_SECONDARY"])).min(1, "Tick at least one stage you run"),
});
export type SchoolStagesForm = z.infer<typeof schoolStagesSchema>;

export const deleteGradeLevelSchema = z.object({
  students: z.enum([GRADE_DELETE_STUDENTS.UNENROL, GRADE_DELETE_STUDENTS.DELETE]),
});
export type DeleteGradeLevelForm = z.infer<typeof deleteGradeLevelSchema>;
