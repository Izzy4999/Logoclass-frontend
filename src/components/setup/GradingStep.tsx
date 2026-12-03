import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { GradeBandPreset } from "@/types/academic";

const FULL_WEIGHT = 100;

export const GradingStep = ({ presets }: { presets: GradeBandPreset[] }) => {
  const { register, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  const { fields, append, remove } = useFieldArray({ control, name: "components" });
  const [preset, components] = useWatch({ control, name: ["gradePreset", "components"] });
  const total = components.reduce((sum, c) => sum + (Number(c.weight) || 0), 0);
  const chosen = presets.find((p) => p.key === preset);

  return (
    <div className="space-y-6">
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Grade scale</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {[...presets.map((p) => ({ key: p.key, name: p.name })), { key: "", name: "Keep or set my own later" }].map((option) => (
            <label
              key={option.key || "none"}
              className={cn("flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm", preset === option.key ? "border-primary bg-primary/5" : "border-input")}
            >
              <input type="radio" value={option.key} {...register("gradePreset")} className="accent-primary" />
              {option.name}
            </label>
          ))}
        </div>
        {chosen && (
          <p className="text-xs text-muted-foreground">
            {chosen.bands.map((band) => `${band.grade} from ${band.minScore}`).join(" · ")}. Added only if you have no grade scale yet.
          </p>
        )}
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Continuous assessment and exam</legend>
        {fields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-[1fr_6rem_6rem_auto] items-center gap-2">
            <input {...register(`components.${index}.name`)} aria-label="Assessment name" className={inputClass(Boolean(errors.components?.[index]?.name))} />
            <input type="number" {...register(`components.${index}.maxScore`, { valueAsNumber: true })} aria-label="Highest score" className={inputClass(Boolean(errors.components?.[index]?.maxScore))} />
            <input type="number" {...register(`components.${index}.weight`, { valueAsNumber: true })} aria-label="Weight in percent" className={inputClass(Boolean(errors.components?.[index]?.weight))} />
            <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)} aria-label="Remove this assessment" disabled={fields.length === 1}>
              <X aria-hidden="true" />
            </Button>
          </div>
        ))}
        <div className="flex items-center justify-between text-xs">
          <span className={total === FULL_WEIGHT ? "text-muted-foreground" : "text-destructive"}>
            Name · highest score · weight %. Weights total {total} of 100.
          </span>
          <Button type="button" variant="secondary" size="sm" onClick={() => append({ name: "", maxScore: 10, weight: 0 })}>
            <Plus aria-hidden="true" /> Add
          </Button>
        </div>
        {errors.components?.root && <p className="text-xs text-destructive">{errors.components.root.message}</p>}
        {errors.components?.message && <p className="text-xs text-destructive">{errors.components.message}</p>}
        <p className="text-xs text-muted-foreground">Added only if your school has no assessments set up yet.</p>
      </fieldset>
    </div>
  );
};
