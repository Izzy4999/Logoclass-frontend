import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { useCourseOfferingMutations, useCourseOfferings } from "@/hooks/useCourseOfferings";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { SEMESTERS } from "@/lib/course-registration";
import { CARD, DANGER_ICON_BUTTON, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { courseOfferingSchema, type CourseOfferingForm } from "@/schemas/course-registration";
import { CourseSelect } from "./CourseSelect";
import { ProgrammeOptions } from "./ProgrammeOptions";

const EMPTY: CourseOfferingForm = { subjectId: "", gradeLevelId: "", programmeId: "", semester: "1", isRequired: false };

/** Which courses each level (and programme) may register in each semester, and which are required. */
export const CourseOfferingsPanel = () => {
  const levels = useGradeLevels();
  const offerings = useCourseOfferings({});
  const { create, remove } = useCourseOfferingMutations();
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<CourseOfferingForm>({
    resolver: zodResolver(courseOfferingSchema),
    defaultValues: EMPTY,
  });

  const submit = (form: CourseOfferingForm): void =>
    create.mutate(
      {
        subjectId: form.subjectId,
        gradeLevelId: form.gradeLevelId,
        semester: Number(form.semester),
        isRequired: form.isRequired,
        ...(form.programmeId && { programmeId: form.programmeId }),
      },
      { onSuccess: () => reset({ ...form, subjectId: "", isRequired: false }) },
    );

  return (
    <section className={`${CARD} space-y-4 p-5`}>
      <div>
        <h2 className="text-sm font-semibold">Courses offered</h2>
        <p className="text-xs text-muted-foreground">
          A course with no programme is offered to every student at the level. Required courses must be registered.
        </p>
      </div>

      <form onSubmit={handleSubmit(submit)} className="grid gap-3 md:grid-cols-6 md:items-end">
        <div className="md:col-span-2">
          <FormField label="Course *" htmlFor="offering-course" error={errors.subjectId?.message}>
            <Controller
              control={control}
              name="subjectId"
              render={({ field }) => <CourseSelect value={field.value} onChange={field.onChange} placeholder="Choose a course" />}
            />
          </FormField>
        </div>
        <FormField label="Level *" htmlFor="offering-level" error={errors.gradeLevelId?.message}>
          <select id="offering-level" {...register("gradeLevelId")} className={inputClass(Boolean(errors.gradeLevelId))}>
            <option value="">Choose</option>
            {levels.data?.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
          </select>
        </FormField>
        <FormField label="Programme" htmlFor="offering-programme">
          <select id="offering-programme" {...register("programmeId")} className={inputClass()}>
            <option value="">Every programme</option>
            <ProgrammeOptions />
          </select>
        </FormField>
        <FormField label="Semester *" htmlFor="offering-semester" error={errors.semester?.message}>
          <select id="offering-semester" {...register("semester")} className={inputClass(Boolean(errors.semester))}>
            {SEMESTERS.map((s) => <option key={s} value={String(s)}>Semester {s}</option>)}
          </select>
        </FormField>
        <div className="flex items-center justify-between gap-2 pb-1">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("isRequired")} className="h-4 w-4 rounded border-slate-300 accent-primary" /> Required
          </label>
          <button type="submit" disabled={create.isPending} className={PRIMARY_BUTTON}>Offer</button>
        </div>
      </form>

      {offerings.isError && <p className="text-sm text-destructive">Offerings could not be loaded. Please try again.</p>}
      {offerings.data?.length === 0 && <p className="text-sm text-muted-foreground">No courses offered yet.</p>}
      {offerings.data && offerings.data.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Course</th>
                <th className="px-3 py-2 font-medium">Credits</th>
                <th className="px-3 py-2 font-medium">Level</th>
                <th className="px-3 py-2 font-medium">Programme</th>
                <th className="px-3 py-2 font-medium">Semester</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {offerings.data.map((o) => (
                <tr key={o.id}>
                  <td className="px-3 py-2">{o.subject.code ? `${o.subject.code} · ` : ""}{o.subject.name}</td>
                  <td className="px-3 py-2 tabular-nums">{o.subject.creditUnits ?? 0}</td>
                  <td className="px-3 py-2">{o.gradeLevel.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{o.programme?.name ?? "Every programme"}</td>
                  <td className="px-3 py-2 tabular-nums">{o.semester}</td>
                  <td className="px-3 py-2">{o.isRequired ? "Required" : "Optional"}</td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      aria-label={`Stop offering ${o.subject.name}`}
                      className={DANGER_ICON_BUTTON}
                      disabled={remove.isPending}
                      onClick={() => remove.mutate(o.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
