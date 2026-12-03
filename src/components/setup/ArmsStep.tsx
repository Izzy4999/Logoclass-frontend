import { useFormContext, useWatch } from "react-hook-form";

import { FormField } from "@/components/academic/FormField";
import { inputClass } from "@/lib/form-styles";
import { classNamesFor, splitArms } from "@/lib/quick-setup";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { SchoolStage } from "@/types/academic";

const PREVIEW_COUNT = 6;

export const ArmsStep = ({ stages }: { stages: SchoolStage[] }) => {
  const { register, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  const [arms, ticked] = useWatch({ control, name: ["arms", "stages"] });
  const levels = stages.filter((stage) => ticked.includes(stage.key)).flatMap((stage) => stage.levels);
  const classes = classNamesFor(levels, splitArms(arms));
  return (
    <div className="space-y-3">
      <FormField label="Arms in each level" htmlFor="setup-arms" error={errors.arms?.message}>
        <input id="setup-arms" {...register("arms")} placeholder="A, B, C or Gold, Silver" className={inputClass(Boolean(errors.arms))} />
      </FormField>
      <p className="text-[13px] text-muted-foreground">
        {classes.length > 0
          ? `${classes.length} classes: ${classes.slice(0, PREVIEW_COUNT).join(", ")}${classes.length > PREVIEW_COUNT ? " and more" : ""}. `
          : "Tick a stage to see the classes. "}
        {splitArms(arms).length === 0 && levels.length > 0 && "No arms: each level becomes one class. "}
        You become their class teacher until you upload your staff and reassign them.
      </p>
    </div>
  );
};
