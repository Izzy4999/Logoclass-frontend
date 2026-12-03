import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { cn } from "@/lib/utils";
import { schoolStagesSchema, type SchoolStagesForm } from "@/schemas/academic";
import type { InstitutionTemplate, SchoolStageKey } from "@/types/academic";

interface SchoolStagesDialogProps {
  template: InstitutionTemplate;
  isPending: boolean;
  onClose: () => void;
  onApply: (stages: SchoolStageKey[]) => void;
}

/** Most schools that pick this template run JSS 1 to SS 3, so those start ticked. */
const DEFAULT_STAGES: SchoolStageKey[] = ["JUNIOR_SECONDARY", "SENIOR_SECONDARY"];

export const SchoolStagesDialog = ({ template, isPending, onClose, onApply }: SchoolStagesDialogProps) => {
  const stages = template.stages ?? [];
  const { register, control, handleSubmit, formState: { errors } } = useForm<SchoolStagesForm>({
    resolver: zodResolver(schoolStagesSchema),
    defaultValues: { stages: DEFAULT_STAGES },
  });
  const ticked = useWatch({ control, name: "stages" });
  const levels = stages.filter((stage) => ticked.includes(stage.key)).flatMap((stage) => stage.levels);

  return (
    <Modal open onClose={onClose} title="Which stages does your school run?" size="md">
      <form onSubmit={handleSubmit(({ stages: chosen }) => onApply(chosen))} className="space-y-4">
        <fieldset className="grid gap-2 sm:grid-cols-2">
          <legend className="sr-only">Stages</legend>
          {stages.map((stage) => (
            <label
              key={stage.key}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors focus-within:ring-2 focus-within:ring-primary/40",
                ticked.includes(stage.key) ? "border-primary bg-primary/5" : "border-input hover:bg-accent",
              )}
            >
              <input type="checkbox" value={stage.key} {...register("stages")} className="mt-0.5 h-4 w-4 rounded accent-primary" />
              <span>
                <span className="block text-sm font-semibold text-foreground">{stage.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {stage.levels[0]} to {stage.levels[stage.levels.length - 1]}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        {errors.stages && <p className="text-xs text-destructive">{errors.stages.message}</p>}
        <p className="text-[13px] text-muted-foreground">
          {levels.length > 0 ? `If you have no levels yet, ${levels.length} are added: ${levels.join(", ")}. ` : ""}
          Your screens will say {template.labels.level.plural}, {template.labels.class.plural} and {template.labels.subject.plural}.
          Nothing you have already set up is changed or removed, and you can rename any level afterwards.
        </p>
        <FormActions onCancel={onClose} submitLabel="Apply template" isPending={isPending} />
      </form>
    </Modal>
  );
};
