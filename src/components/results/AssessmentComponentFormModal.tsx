import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useAssessmentComponentMutations } from "@/hooks/useAssessmentComponentMutations";
import { inputClass } from "@/lib/form-styles";
import { assessmentComponentSchema, type AssessmentComponentForm } from "@/schemas/results";
import type { AssessmentComponent } from "@/types/result";

interface AssessmentComponentFormModalProps {
  open: boolean;
  component: AssessmentComponent | null;
  /** Subject the new component belongs to; undefined adds to the school defaults. */
  subjectId?: string;
  onClose: () => void;
}

const formOf = (component: AssessmentComponent | null): AssessmentComponentForm => ({
  name: component?.name ?? "",
  maxScore: component ? String(Number(component.maxScore)) : "",
  weight: component ? String(Number(component.weight)) : "",
  order: component ? String(component.order) : "",
});

export const AssessmentComponentFormModal = ({ open, component, subjectId, onClose }: AssessmentComponentFormModalProps) => {
  const { create, update } = useAssessmentComponentMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AssessmentComponentForm>({
    resolver: zodResolver(assessmentComponentSchema),
    defaultValues: formOf(component),
  });

  useEffect(() => {
    if (open) reset(formOf(component));
  }, [open, component, reset]);

  const submit = (form: AssessmentComponentForm): void => {
    const input = {
      name: form.name,
      maxScore: form.maxScore,
      weight: form.weight,
      ...(form.order !== "" && { order: Number(form.order) }),
    };
    if (component) update.mutate({ id: component.id, input }, { onSuccess: onClose });
    else create.mutate({ ...input, ...(subjectId && { subjectId }) }, { onSuccess: onClose });
  };

  return (
    <Modal open={open} onClose={onClose} title={component ? "Edit component" : "New component"}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <FormField label="Name *" htmlFor="component-name" error={errors.name?.message}>
          <input id="component-name" {...register("name")} placeholder="e.g. First test" className={inputClass(Boolean(errors.name))} />
        </FormField>
        <div className="grid grid-cols-3 gap-3">
          <FormField label="Out of *" htmlFor="component-max" error={errors.maxScore?.message}>
            <input id="component-max" inputMode="decimal" {...register("maxScore")} placeholder="20" className={inputClass(Boolean(errors.maxScore))} />
          </FormField>
          <FormField label="Weight % *" htmlFor="component-weight" error={errors.weight?.message} hint="Share of the total">
            <input id="component-weight" inputMode="decimal" {...register("weight")} placeholder="20" className={inputClass(Boolean(errors.weight))} />
          </FormField>
          <FormField label="Order" htmlFor="component-order" error={errors.order?.message}>
            <input id="component-order" inputMode="numeric" {...register("order")} placeholder="1" className={inputClass(Boolean(errors.order))} />
          </FormField>
        </div>
        <FormActions onCancel={onClose} submitLabel={component ? "Save changes" : "Add component"} isPending={create.isPending || update.isPending} />
      </form>
    </Modal>
  );
};
