import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Trash2 } from "lucide-react";

import { Skeleton } from "@/components/ui/Skeleton";
import { useGradeScale } from "@/hooks/useGradeScale";
import { useSaveGradeScale } from "@/hooks/useSaveGradeScale";
import { CARD, DANGER_ICON_BUTTON, PRIMARY_BUTTON, SECONDARY_BUTTON, inputClass } from "@/lib/form-styles";
import { MAX_GRADE_BANDS } from "@/lib/results";
import { cn } from "@/lib/utils";
import { gradeScaleSchema, type GradeScaleForm as GradeScaleValues } from "@/schemas/results";
import type { GradeBand } from "@/types/result";

const STARTER_SCALE: GradeScaleValues["bands"] = [
  { grade: "A", minScore: "70", remark: "Excellent", gradePoint: "" },
  { grade: "B", minScore: "60", remark: "Very good", gradePoint: "" },
  { grade: "C", minScore: "50", remark: "Credit", gradePoint: "" },
  { grade: "D", minScore: "45", remark: "Pass", gradePoint: "" },
  { grade: "E", minScore: "40", remark: "Weak pass", gradePoint: "" },
  { grade: "F", minScore: "0", remark: "Fail", gradePoint: "" },
];

const valuesOf = (bands: GradeBand[] | undefined): GradeScaleValues => ({
  bands:
    bands && bands.length > 0
      ? bands.map((b) => ({ grade: b.grade, minScore: String(Number(b.minScore)), remark: b.remark ?? "", gradePoint: b.gradePoint === null ? "" : String(Number(b.gradePoint)) }))
      : STARTER_SCALE,
});

export const GradeScaleForm = () => {
  const { data: bands, isLoading, isError } = useGradeScale();
  const save = useSaveGradeScale();
  const { register, control, handleSubmit, reset, formState: { errors, isDirty } } = useForm<GradeScaleValues>({
    resolver: zodResolver(gradeScaleSchema),
    defaultValues: valuesOf(undefined),
  });
  const { fields, append, remove } = useFieldArray({ control, name: "bands" });

  useEffect(() => {
    if (bands) reset(valuesOf(bands));
  }, [bands, reset]);

  const submit = (form: GradeScaleValues): void =>
    save.mutate(
      form.bands.map((b) => ({
        grade: b.grade,
        minScore: b.minScore,
        ...(b.remark && { remark: b.remark }),
        ...(b.gradePoint && { gradePoint: b.gradePoint }),
      })),
    );

  return (
    <section className={cn(CARD, "p-5")} aria-labelledby="grade-scale-heading">
      <h2 id="grade-scale-heading" className="text-base font-semibold">Grade scale</h2>
      <p className="text-sm text-muted-foreground mt-0.5 mb-4">
        A total earns the grade of the highest band it reaches. One band must start at 0. Grade points are optional and
        drive GPA; above 0 counts as a pass.
        {bands?.length === 0 && " A common Nigerian scale is filled in for you; save it or change it."}
      </p>
      {isLoading && <Skeleton className="h-40 w-full" />}
      {isError && <p className="text-sm text-destructive">The grade scale could not be loaded.</p>}
      {!isLoading && !isError && (
        <form onSubmit={handleSubmit(submit)} className="space-y-2">
          <div className="grid grid-cols-[5rem_7rem_5rem_1fr_2rem] gap-2 text-xs font-medium text-muted-foreground">
            <span>Grade</span>
            <span>From total</span>
            <span>Points</span>
            <span>Remark</span>
          </div>
          {fields.map((field, i) => {
            const bandErrors = errors.bands?.[i];
            return (
              <div key={field.id} className="grid grid-cols-[5rem_7rem_5rem_1fr_2rem] items-start gap-2">
                <div>
                  <input aria-label={`Grade ${i + 1}`} {...register(`bands.${i}.grade`)} className={cn(inputClass(Boolean(bandErrors?.grade)), "mt-0")} />
                  {bandErrors?.grade && <p className="text-xs text-destructive mt-1">{bandErrors.grade.message}</p>}
                </div>
                <div>
                  <input aria-label={`Lowest total for grade ${i + 1}`} inputMode="decimal" {...register(`bands.${i}.minScore`)} className={cn(inputClass(Boolean(bandErrors?.minScore)), "mt-0 tabular-nums")} />
                  {bandErrors?.minScore && <p className="text-xs text-destructive mt-1">{bandErrors.minScore.message}</p>}
                </div>
                <div>
                  <input aria-label={`Grade points for grade ${i + 1}`} inputMode="decimal" {...register(`bands.${i}.gradePoint`)} className={cn(inputClass(Boolean(bandErrors?.gradePoint)), "mt-0 tabular-nums")} />
                  {bandErrors?.gradePoint && <p className="text-xs text-destructive mt-1">{bandErrors.gradePoint.message}</p>}
                </div>
                <input aria-label={`Remark ${i + 1}`} {...register(`bands.${i}.remark`)} className={cn(inputClass(Boolean(bandErrors?.remark)), "mt-0")} />
                <button type="button" className={cn(DANGER_ICON_BUTTON, "mt-1.5")} aria-label={`Remove band ${i + 1}`} onClick={() => remove(i)}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
          {errors.bands?.root?.message && <p className="text-xs text-destructive">{errors.bands.root.message}</p>}
          {errors.bands?.message && <p className="text-xs text-destructive">{errors.bands.message}</p>}
          <div className="flex justify-between pt-2">
            <button
              type="button"
              className={SECONDARY_BUTTON}
              disabled={fields.length >= MAX_GRADE_BANDS}
              onClick={() => append({ grade: "", minScore: "", remark: "", gradePoint: "" })}
            >
              <Plus className="h-4 w-4" /> Add band
            </button>
            <button type="submit" className={PRIMARY_BUTTON} disabled={save.isPending || (!isDirty && (bands?.length ?? 0) > 0)}>
              {save.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save scale
            </button>
          </div>
        </form>
      )}
    </section>
  );
};
