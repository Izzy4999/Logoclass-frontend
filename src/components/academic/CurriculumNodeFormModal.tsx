import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useCurriculumMutations } from "@/hooks/useCurriculumMutations";
import { inputClass } from "@/lib/form-styles";
import { curriculumNodeSchema, type CurriculumNodeForm } from "@/schemas/academic";
import type { CurriculumNode, CurriculumOwner } from "@/types/academic";

export type NodeFormTarget =
  | { mode: "create"; owner: CurriculumOwner; parent: CurriculumNode | null; suggestedType: string }
  | { mode: "edit"; node: CurriculumNode };

interface CurriculumNodeFormModalProps {
  target: NodeFormTarget | null;
  onClose: () => void;
}

const defaultsFor = (target: NodeFormTarget | null): CurriculumNodeForm =>
  target?.mode === "edit"
    ? { title: target.node.title, typeLabel: target.node.typeLabel }
    : { title: "", typeLabel: target?.suggestedType ?? "" };

export const CurriculumNodeFormModal = ({ target, onClose }: CurriculumNodeFormModalProps) => {
  const { create, update } = useCurriculumMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CurriculumNodeForm>({
    resolver: zodResolver(curriculumNodeSchema),
    defaultValues: defaultsFor(target),
  });

  useEffect(() => {
    reset(defaultsFor(target));
  }, [target, reset]);

  const submit = (form: CurriculumNodeForm): void => {
    if (!target) return;
    if (target.mode === "edit") {
      update.mutate({ id: target.node.id, input: form }, { onSuccess: onClose });
      return;
    }
    // A child inherits its parent's subject or programme, so only a top-level item sends the owner.
    const placement = target.parent ? { parentId: target.parent.id } : target.owner;
    create.mutate({ ...form, ...placement }, { onSuccess: onClose });
  };

  const title =
    target?.mode === "edit"
      ? `Edit ${target.node.typeLabel.toLowerCase()}`
      : target?.parent
        ? `Add under ${target.parent.title}`
        : "Add a top-level item";

  return (
    <Modal open={target !== null} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <FormField label="Type *" htmlFor="node-type" error={errors.typeLabel?.message} hint="Module, Unit, Topic, Week…">
          <input id="node-type" {...register("typeLabel")} className={inputClass(Boolean(errors.typeLabel))} />
        </FormField>
        <FormField label="Title *" htmlFor="node-title" error={errors.title?.message}>
          <input id="node-title" {...register("title")} placeholder="e.g. Module 1: Foundations" className={inputClass(Boolean(errors.title))} />
        </FormField>
        <FormActions
          onCancel={onClose}
          submitLabel={target?.mode === "edit" ? "Save changes" : "Add"}
          isPending={create.isPending || update.isPending}
        />
      </form>
    </Modal>
  );
};
