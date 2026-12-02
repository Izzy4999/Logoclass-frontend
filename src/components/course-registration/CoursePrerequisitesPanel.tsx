import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { useCoursePrerequisiteMutations, useCoursePrerequisites } from "@/hooks/useCoursePrerequisites";
import { CARD, DANGER_ICON_BUTTON, PRIMARY_BUTTON } from "@/lib/form-styles";
import { coursePrerequisiteSchema, type CoursePrerequisiteForm } from "@/schemas/course-registration";
import type { CourseSummary } from "@/types/course-registration";
import { CourseSelect } from "./CourseSelect";

const EMPTY: CoursePrerequisiteForm = { subjectId: "", prerequisiteId: "" };

const nameOf = (course: CourseSummary): string => (course.code ? `${course.code} · ${course.name}` : course.name);

/** Courses a student must pass before registering another. */
export const CoursePrerequisitesPanel = () => {
  const prerequisites = useCoursePrerequisites();
  const { create, remove } = useCoursePrerequisiteMutations();
  const { control, handleSubmit, reset, formState: { errors } } = useForm<CoursePrerequisiteForm>({
    resolver: zodResolver(coursePrerequisiteSchema),
    defaultValues: EMPTY,
  });

  return (
    <section className={`${CARD} space-y-4 p-5`}>
      <div>
        <h2 className="text-sm font-semibold">Prerequisites</h2>
        <p className="text-xs text-muted-foreground">A student cannot register a course until every prerequisite is marked passed.</p>
      </div>

      <form
        onSubmit={handleSubmit((form) => create.mutate(form, { onSuccess: () => reset(EMPTY) }))}
        className="grid gap-3 md:grid-cols-5 md:items-end"
      >
        <div className="md:col-span-2">
          <FormField label="Course *" htmlFor="prerequisite-course" error={errors.subjectId?.message}>
            <Controller
              control={control}
              name="subjectId"
              render={({ field }) => <CourseSelect value={field.value} onChange={field.onChange} placeholder="The later course" />}
            />
          </FormField>
        </div>
        <div className="md:col-span-2">
          <FormField label="Needs passed first *" htmlFor="prerequisite-required" error={errors.prerequisiteId?.message}>
            <Controller
              control={control}
              name="prerequisiteId"
              render={({ field }) => <CourseSelect value={field.value} onChange={field.onChange} placeholder="The earlier course" />}
            />
          </FormField>
        </div>
        <div className="flex justify-end pb-1">
          <button type="submit" disabled={create.isPending} className={PRIMARY_BUTTON}>Add</button>
        </div>
      </form>

      {prerequisites.isError && <p className="text-sm text-destructive">Prerequisites could not be loaded. Please try again.</p>}
      {prerequisites.data?.length === 0 && <p className="text-sm text-muted-foreground">No prerequisites set.</p>}
      {prerequisites.data && prerequisites.data.length > 0 && (
        <ul className="divide-y divide-slate-100 text-sm">
          {prerequisites.data.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-3 py-2">
              <span>
                <span className="font-medium">{nameOf(p.subject)}</span>
                <span className="text-muted-foreground"> needs </span>
                {nameOf(p.prerequisite)}
              </span>
              <button
                type="button"
                aria-label={`Remove ${p.prerequisite.name} as a prerequisite of ${p.subject.name}`}
                className={DANGER_ICON_BUTTON}
                disabled={remove.isPending}
                onClick={() => remove.mutate(p.id)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
