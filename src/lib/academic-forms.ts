import { CLASS_STATUS, SUBJECT_CATEGORY } from "@/lib/academic";
import type { ClassForm, GradeLevelForm, SubjectForm } from "@/schemas/academic";
import type {
  ClassInput,
  ClassSection,
  GradeLevel,
  GradeLevelInput,
  Subject,
  SubjectInput,
} from "@/types/class";

const orUndefined = (value: string): string | undefined => value || undefined;
const numberOrUndefined = (value: string): number | undefined => (value === "" ? undefined : Number(value));
/** API dates are ISO timestamps; date inputs want YYYY-MM-DD. */
const dateInput = (iso: string | null): string => iso?.slice(0, 10) ?? "";

export const gradeLevelFormOf = (level: GradeLevel | null): GradeLevelForm => ({
  name: level?.name ?? "",
  description: level?.description ?? "",
  unitId: level?.unit?.id ?? "",
});

export const gradeLevelInputOf = (form: GradeLevelForm): GradeLevelInput => ({
  name: form.name,
  description: orUndefined(form.description),
  unitId: orUndefined(form.unitId),
});

export const subjectFormOf = (subject: Subject | null): SubjectForm => ({
  name: subject?.name ?? "",
  code: subject?.code ?? "",
  description: subject?.description ?? "",
  gradeLevelId: subject?.gradeLevel?.id ?? "",
  unitId: subject?.unit?.id ?? "",
  creditUnits: subject?.creditUnits?.toString() ?? "",
  category: subject?.category ?? SUBJECT_CATEGORY.CORE,
});

export const subjectInputOf = (form: SubjectForm): SubjectInput => ({
  name: form.name,
  code: orUndefined(form.code),
  description: orUndefined(form.description),
  gradeLevelId: orUndefined(form.gradeLevelId),
  unitId: orUndefined(form.unitId),
  creditUnits: numberOrUndefined(form.creditUnits),
  category: form.category,
});

export const classFormOf = (klass: ClassSection | null): ClassForm => ({
  name: klass?.name ?? "",
  section: klass?.section ?? "",
  gradeLevelId: klass?.gradeLevel?.id ?? "",
  unitId: klass?.unit?.id ?? "",
  teacherId: klass?.teacher?.id ?? "",
  startDate: dateInput(klass?.startDate ?? null),
  endDate: dateInput(klass?.endDate ?? null),
  capacity: klass?.capacity?.toString() ?? "",
  status: klass?.status ?? CLASS_STATUS.RUNNING,
});

export const classInputOf = (form: ClassForm): ClassInput => ({
  name: form.name,
  section: orUndefined(form.section),
  gradeLevelId: orUndefined(form.gradeLevelId),
  unitId: orUndefined(form.unitId),
  teacherId: form.teacherId,
  startDate: orUndefined(form.startDate),
  endDate: orUndefined(form.endDate),
  capacity: numberOrUndefined(form.capacity),
  status: form.status,
});

/** "12 Jan 2027 – 10 Apr 2027", or whichever end is set. */
export const formatDateRange = (start: string | null, end: string | null): string => {
  const format = (iso: string): string =>
    new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  if (start && end) return `${format(start)} – ${format(end)}`;
  if (start) return `From ${format(start)}`;
  if (end) return `Until ${format(end)}`;
  return "";
};
