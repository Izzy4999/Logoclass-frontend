import { useFormContext } from "react-hook-form";

import { splitArms } from "@/lib/quick-setup";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { GradeBandPreset, SchoolStage } from "@/types/academic";

interface ReviewStepProps {
  stages: SchoolStage[];
  presets: GradeBandPreset[];
}

export const ReviewStep = ({ stages, presets }: ReviewStepProps) => {
  const { getValues } = useFormContext<QuickSetupForm>();
  const form = getValues();
  const levels = stages.filter((stage) => form.stages.includes(stage.key)).flatMap((stage) => stage.levels);
  const arms = splitArms(form.arms);
  const subjects = form.subjects.filter((s) => s.selected && form.stages.includes(s.stage));
  const rows = [
    ["Levels", `${levels.length}: ${levels.join(", ")}`],
    ["Classes", arms.length ? `${levels.length * arms.length} (${arms.join(", ")} in each level)` : `${levels.length} (one per level, no arms)`],
    ["Subjects", `${subjects.length} per stage list, added to each level`],
    ["Session", `${form.year.name}, current term: ${form.year.terms[form.year.currentTerm]?.name ?? ""}`],
    ["Grade scale", presets.find((p) => p.key === form.gradePreset)?.name ?? "Your own"],
    ["Assessment", form.components.map((c) => `${c.name} ${c.weight}%`).join(", ")],
  ];
  return (
    <div className="space-y-3">
      <dl className="divide-y divide-border rounded-lg border border-input">
        {rows.map(([term, detail]) => (
          <div key={term} className="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr]">
            <dt className="text-sm font-medium text-foreground">{term}</dt>
            <dd className="text-sm text-muted-foreground">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="text-[13px] text-muted-foreground">
        Anything your school already has is kept as it is; only what is missing is added. You can change every part afterwards.
      </p>
    </div>
  );
};
