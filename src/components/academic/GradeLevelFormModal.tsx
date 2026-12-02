import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { UnitSelect } from "@/components/academic/UnitSelect";
import { useGradeLevelMutations } from "@/hooks/useAcademicRecordMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { gradeLevelFormOf, gradeLevelInputOf } from "@/lib/academic-forms";
import { inputClass } from "@/lib/form-styles";
import { gradeLevelSchema, type GradeLevelForm } from "@/schemas/academic";
import type { GradeLevel } from "@/types/class";

interface GradeLevelFormModalProps {
  open: boolean;
  level: GradeLevel | null;
  onClose: () => void;
}

export const GradeLevelFormModal = ({ open, level, onClose }: GradeLevelFormModalProps) => {
  const { labels } = useSchoolLabels();
  const { create, update } = useGradeLevelMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<GradeLevelForm>({
    resolver: zodResolver(gradeLevelSchema),
    defaultValues: gradeLevelFormOf(level),
  });

  useEffect(() => {
    if (open) reset(gradeLevelFormOf(level));
  }, [open, level, reset]);

  const submit = (form: GradeLevelForm): void => {
    const input = gradeLevelInputOf(form);
    if (level) update.mutate({ id: level.id, input }, { onSuccess: onClose });
    else create.mutate(input, { onSuccess: onClose });
  };

  return (
    <Modal open={open} onClose={onClose} title={`${level ? "Edit" : "New"} ${labels.level.singular.toLowerCase()}`}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <FormField label="Name *" htmlFor="level-name" error={errors.name?.message}>
          <input id="level-name" {...register("name")} placeholder="e.g. JSS 1" className={inputClass(Boolean(errors.name))} />
        </FormField>
        <FormField label={`${labels.units[0] ?? "Section"} (optional)`} htmlFor="level-unit" error={errors.unitId?.message}>
          <UnitSelect id="level-unit" emptyLabel="— None —" hasError={Boolean(errors.unitId)} {...register("unitId")} />
        </FormField>
        <FormField label="Description (optional)" htmlFor="level-description" error={errors.description?.message}>
          <textarea id="level-description" rows={2} {...register("description")} className={`${inputClass(Boolean(errors.description))} resize-none`} />
        </FormField>
        <FormActions onCancel={onClose} submitLabel={level ? "Save changes" : "Create"} isPending={create.isPending || update.isPending} />
      </form>
    </Modal>
  );
};
