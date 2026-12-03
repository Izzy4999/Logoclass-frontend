import { useFormContext, useWatch } from "react-hook-form";

import { FormField } from "@/components/academic/FormField";
import { inputClass } from "@/lib/form-styles";
import { splitArms } from "@/lib/quick-setup";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { SchoolStage } from "@/types/academic";

const PREVIEW_COUNT = 6;

export const ArmsStep = ({ stages }: { stages: SchoolStage[] }) => {
  const { register, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  const [arms, ticked] = useWatch({ control, name: ["arms", "stages"] });
  const levels = stages.filter((stage) => ticked.includes(stage.key)).flatMap((stage) => stage.levels);
  const classes = levels.flatMap((level) => splitArms(arms).map((arm) => `${level}${arm}`));
  return (
    <div className="space-y-3">
      <FormField label="Arms in each level" htmlFor="setup-arms" error={errors.arms?.message}>
        <input id="setup-arms" {...register("arms")} placeholder="A, B, C" className={inputClass(Boolean(errors.arms))} />
      </FormField>
      <p className="text-[13px] text-muted-foreground">
        {classes.length > 0
          ? `${classes.length} classes: ${classes.slice(0, PREVIEW_COUNT).join(", ")}${classes.length > PREVIEW_COUNT ? " and more" : ""}. `
          : "Leave empty to add classes later. "}
        You become their class teacher until you upload your staff and reassign them.
      </p>
    </div>
  );
};
