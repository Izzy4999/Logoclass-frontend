import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { levelRangeLabel } from "@/lib/quick-setup";
import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { SchoolStage, SchoolStageKey } from "@/types/academic";

export const SubjectsStep = ({ stages }: { stages: SchoolStage[] }) => {
  const { register, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  const { fields, append } = useFieldArray({ control, name: "subjects" });
  const ticked = useWatch({ control, name: "stages" });
  const addSubject = (stage: SchoolStageKey): void => append({ stage, name: "", category: "CORE", selected: true });

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">Core subjects start ticked. Each subject is added to every level in its stage, unless it shows a level range. The list follows NERDC's 2025 curriculum.</p>
      {stages
        .filter((stage) => ticked.includes(stage.key))
        .map((stage) => (
          <section key={stage.key} aria-labelledby={`subjects-${stage.key}`} className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 id={`subjects-${stage.key}`} className="text-sm font-semibold text-foreground">{stage.name}</h3>
              <Button type="button" variant="secondary" size="sm" onClick={() => addSubject(stage.key)}>
                <Plus aria-hidden="true" /> Add subject
              </Button>
            </div>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {fields.map((field, index) =>
                field.stage !== stage.key ? null : (
                  <li key={field.id} className="flex items-center gap-2 rounded-md border border-input px-3 py-2">
                    <input type="checkbox" {...register(`subjects.${index}.selected`)} aria-label="Offer this subject" className="h-4 w-4 accent-primary" />
                    <input
                      {...register(`subjects.${index}.name`)}
                      aria-label="Subject name"
                      placeholder="Subject name"
                      className={`${inputClass(Boolean(errors.subjects?.[index]?.name))} h-8 flex-1`}
                    />
                    {field.levels && <span className="shrink-0 text-xs text-muted-foreground">{levelRangeLabel(field.levels)}</span>}
                    <select {...register(`subjects.${index}.category`)} aria-label="Core or elective" className="h-8 rounded-md border border-input bg-transparent px-2 text-xs">
                      <option value="CORE">Core</option>
                      <option value="ELECTIVE">Elective</option>
                    </select>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
    </div>
  );
};
