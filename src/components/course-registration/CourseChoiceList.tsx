import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRegisterCourses } from "@/hooks/useRegisterCourses";
import { CARD, PRIMARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { registerCoursesSchema, type RegisterCoursesForm } from "@/schemas/course-registration";
import type { CourseOption, CourseRegistration } from "@/types/course-registration";

const isLocked = (course: CourseOption): boolean => course.required || course.carryover;
const isBlocked = (course: CourseOption): boolean => course.prerequisites.some((p) => !p.passed);

const formOf = (registration: CourseRegistration): RegisterCoursesForm => ({
  subjectIds: registration.courses.filter((c) => c.registered && !isLocked(c)).map((c) => c.subjectId),
});

const tagOf = (course: CourseOption): string | null => {
  if (course.carryover) return "Carryover";
  if (course.required) return "Required";
  if (!course.offered) return "No longer offered";
  return null;
};

/** The student's course list for one semester; required courses and carryovers are always included. */
export const CourseChoiceList = ({ registration }: { registration: CourseRegistration }) => {
  const save = useRegisterCourses(registration.term.id);
  const { register, control, handleSubmit, reset } = useForm<RegisterCoursesForm>({
    resolver: zodResolver(registerCoursesSchema),
    defaultValues: formOf(registration),
  });
  useEffect(() => reset(formOf(registration)), [registration, reset]);
  const picked = useWatch({ control, name: "subjectIds" });

  const { term, courses } = registration;
  const locked = courses.filter(isLocked).map((c) => c.subjectId);
  const chosen = new Set([...locked, ...(picked ?? [])]);
  const credits = courses.filter((c) => chosen.has(c.subjectId)).reduce((sum, c) => sum + c.creditUnits, 0);
  const belowMin = term.minCreditLoad !== null && credits < term.minCreditLoad;
  const aboveMax = term.maxCreditLoad !== null && credits > term.maxCreditLoad;

  return (
    <form
      onSubmit={handleSubmit((form) => save.mutate([...locked, ...form.subjectIds]))}
      className={`${CARD} space-y-4 p-5`}
    >
      <ul className="divide-y divide-slate-100">
        {courses.map((course) => {
          const tag = tagOf(course);
          const blocked = isBlocked(course) && !isLocked(course);
          const missing = course.prerequisites.filter((p) => !p.passed).map((p) => p.name);
          return (
            <li key={course.subjectId} className="flex items-start gap-3 py-3">
              {isLocked(course) ? (
                <input type="checkbox" checked readOnly disabled aria-label={course.name} className="mt-0.5 h-4 w-4 accent-primary" />
              ) : (
                <input
                  type="checkbox"
                  value={course.subjectId}
                  disabled={blocked || !term.isOpen}
                  aria-label={course.name}
                  {...register("subjectIds")}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-primary"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className={cn("text-sm font-medium", blocked && "text-muted-foreground")}>
                  {course.code ? `${course.code} · ` : ""}
                  {course.name}
                  {tag && <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{tag}</span>}
                </p>
                {missing.length > 0 && <p className="text-xs text-destructive">Pass {missing.join(", ")} first</p>}
              </div>
              <span className="text-sm tabular-nums text-muted-foreground">{course.creditUnits} cr</span>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <p className={cn("text-sm", (belowMin || aboveMax) && "text-destructive")}>
          <span className="font-semibold tabular-nums">{credits}</span> credit units selected
          {term.minCreditLoad !== null && term.maxCreditLoad !== null && ` (allowed ${term.minCreditLoad}–${term.maxCreditLoad})`}
        </p>
        <button type="submit" disabled={!term.isOpen || save.isPending} className={PRIMARY_BUTTON}>
          {registration.registeredCredits > 0 ? "Update registration" : "Register courses"}
        </button>
      </div>
    </form>
  );
};
