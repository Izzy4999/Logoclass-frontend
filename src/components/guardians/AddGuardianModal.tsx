import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useGuardianMutations } from "@/hooks/useGuardianMutations";
import { inputClass } from "@/lib/form-styles";
import { RELATIONSHIP_LABEL, RELATIONSHIPS } from "@/lib/guardians";
import { guardianSchema, type GuardianForm } from "@/schemas/guardian";

interface AddGuardianModalProps {
  open: boolean;
  studentId: string;
  onClose: () => void;
}

const EMPTY_FORM: GuardianForm = { firstName: "", lastName: "", email: "", phone: "", relationship: "MOTHER" };

export const AddGuardianModal = ({ open, studentId, onClose }: AddGuardianModalProps) => {
  const { add } = useGuardianMutations(studentId);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<GuardianForm>({
    resolver: zodResolver(guardianSchema),
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    if (open) reset(EMPTY_FORM);
  }, [open, reset]);

  const submit = (form: GuardianForm): void => {
    add.mutate(
      {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        relationship: form.relationship,
        ...(form.phone && { phone: form.phone }),
      },
      { onSuccess: onClose },
    );
  };

  return (
    <Modal open={open} onClose={onClose} title="Add a guardian">
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="First name *" htmlFor="guardian-first" error={errors.firstName?.message}>
            <input id="guardian-first" {...register("firstName")} className={inputClass(Boolean(errors.firstName))} />
          </FormField>
          <FormField label="Last name *" htmlFor="guardian-last" error={errors.lastName?.message}>
            <input id="guardian-last" {...register("lastName")} className={inputClass(Boolean(errors.lastName))} />
          </FormField>
        </div>
        <FormField
          label="Email *"
          htmlFor="guardian-email"
          error={errors.email?.message}
          hint="They get a link to confirm. The pupil stays hidden from them until they do."
        >
          <input id="guardian-email" type="email" autoComplete="off" {...register("email")} className={inputClass(Boolean(errors.email))} />
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Phone" htmlFor="guardian-phone" error={errors.phone?.message}>
            <input id="guardian-phone" type="tel" {...register("phone")} className={inputClass(Boolean(errors.phone))} />
          </FormField>
          <FormField label="Relationship *" htmlFor="guardian-relationship" error={errors.relationship?.message}>
            <select id="guardian-relationship" {...register("relationship")} className={inputClass(Boolean(errors.relationship))}>
              {RELATIONSHIPS.map((relationship) => (
                <option key={relationship} value={relationship}>
                  {RELATIONSHIP_LABEL[relationship]}
                </option>
              ))}
            </select>
          </FormField>
        </div>
        <FormActions onCancel={onClose} submitLabel="Add and send link" isPending={add.isPending} />
      </form>
    </Modal>
  );
};
