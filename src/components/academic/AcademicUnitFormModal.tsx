import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useAcademicUnitMutations } from "@/hooks/useAcademicUnitMutations";
import { inputClass } from "@/lib/form-styles";
import { academicUnitSchema, type AcademicUnitForm } from "@/schemas/academic";
import type { AcademicUnit } from "@/types/academic";

/** Either a new unit (under `parent`, or at the root) or an edit of `unit`. */
export type UnitFormTarget =
  | { mode: "create"; parent: AcademicUnit | null; suggestedType: string }
  | { mode: "edit"; unit: AcademicUnit };

interface AcademicUnitFormModalProps {
  target: UnitFormTarget | null;
  onClose: () => void;
}

const defaultsFor = (target: UnitFormTarget | null): AcademicUnitForm =>
  target?.mode === "edit"
    ? { name: target.unit.name, code: target.unit.code ?? "", typeLabel: target.unit.typeLabel }
    : { name: "", code: "", typeLabel: target?.suggestedType ?? "" };

export const AcademicUnitFormModal = ({ target, onClose }: AcademicUnitFormModalProps) => {
  const { create, update } = useAcademicUnitMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AcademicUnitForm>({
    resolver: zodResolver(academicUnitSchema),
    defaultValues: defaultsFor(target),
  });

  useEffect(() => {
    reset(defaultsFor(target));
  }, [target, reset]);

  const submit = (form: AcademicUnitForm): void => {
    const input = { name: form.name, code: form.code || null, typeLabel: form.typeLabel };
    if (target?.mode === "edit") {
      update.mutate({ id: target.unit.id, input }, { onSuccess: onClose });
    } else {
      create.mutate({ ...input, parentId: target?.parent?.id ?? null }, { onSuccess: onClose });
    }
  };

  const title =
    target?.mode === "edit"
      ? `Edit ${target.unit.typeLabel.toLowerCase()}`
      : target?.parent
        ? `Add under ${target.parent.name}`
        : "Add a top-level unit";

  return (
    <Modal open={target !== null} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Type *" htmlFor="unit-type" error={errors.typeLabel?.message} hint="Faculty, Section, Programme…">
            <input id="unit-type" {...register("typeLabel")} className={inputClass(Boolean(errors.typeLabel))} />
          </FormField>
          <FormField label="Code" htmlFor="unit-code" error={errors.code?.message}>
            <input id="unit-code" {...register("code")} placeholder="e.g. SCI" className={inputClass(Boolean(errors.code))} />
          </FormField>
        </div>
        <FormField label="Name *" htmlFor="unit-name" error={errors.name?.message}>
          <input id="unit-name" {...register("name")} placeholder="e.g. Faculty of Science" className={inputClass(Boolean(errors.name))} />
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
