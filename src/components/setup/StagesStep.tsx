import { useFormContext, useWatch } from "react-hook-form";

import { cn } from "@/lib/utils";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { SchoolStage } from "@/types/academic";

export const StagesStep = ({ stages }: { stages: SchoolStage[] }) => {
  const { register, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  const ticked = useWatch({ control, name: "stages" });
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm text-muted-foreground">Tick every stage your school runs. Levels are created youngest first.</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {stages.map((stage) => (
          <label
            key={stage.key}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors focus-within:ring-2 focus-within:ring-primary/40",
              ticked.includes(stage.key) ? "border-primary bg-primary/5" : "border-input hover:bg-accent",
            )}
          >
            <input type="checkbox" value={stage.key} {...register("stages")} className="mt-0.5 h-4 w-4 accent-primary" />
            <span>
              <span className="block font-semibold text-foreground">{stage.name}</span>
              <span className="block text-xs text-muted-foreground">{stage.levels.join(", ")}</span>
            </span>
          </label>
        ))}
      </div>
      {errors.stages && <p className="text-xs text-destructive">{errors.stages.message}</p>}
    </fieldset>
  );
};
