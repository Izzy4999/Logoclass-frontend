import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { useAcceptGuardianInvite } from "@/hooks/useGuardianInvite";
import { inputClass, PRIMARY_BUTTON } from "@/lib/form-styles";
import { newAccountInviteSchema, type NewAccountInviteForm as NewAccountForm } from "@/schemas/guardian";
import type { GuardianInvitePreview } from "@/types/guardian";

interface NewAccountInviteFormProps {
  token: string;
  preview: GuardianInvitePreview;
  onConfirmed: () => void;
}

export const NewAccountInviteForm = ({ token, preview, onConfirmed }: NewAccountInviteFormProps) => {
  const accept = useAcceptGuardianInvite();
  const { register, handleSubmit, formState: { errors } } = useForm<NewAccountForm>({
    resolver: zodResolver(newAccountInviteSchema),
    defaultValues: { firstName: preview.guardianFirstName, lastName: preview.guardianLastName, password: "", confirmPassword: "" },
  });

  const submit = (form: NewAccountForm): void => {
    accept.mutate(
      { token, password: form.password, firstName: form.firstName, lastName: form.lastName },
      { onSuccess: onConfirmed },
    );
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Create your parent account for <span className="font-medium text-foreground">{preview.email}</span>. You sign in with this email
        and see every child you confirm, whichever school they attend.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="First name" htmlFor="invite-first" error={errors.firstName?.message}>
          <input id="invite-first" autoComplete="given-name" {...register("firstName")} className={inputClass(Boolean(errors.firstName))} />
        </FormField>
        <FormField label="Last name" htmlFor="invite-last" error={errors.lastName?.message}>
          <input id="invite-last" autoComplete="family-name" {...register("lastName")} className={inputClass(Boolean(errors.lastName))} />
        </FormField>
      </div>
      <FormField label="Password" htmlFor="invite-password" error={errors.password?.message} hint="8+ characters with an uppercase letter, a number and a symbol">
        <input id="invite-password" type="password" autoComplete="new-password" {...register("password")} className={inputClass(Boolean(errors.password))} />
      </FormField>
      <FormField label="Confirm password" htmlFor="invite-confirm" error={errors.confirmPassword?.message}>
        <input id="invite-confirm" type="password" autoComplete="new-password" {...register("confirmPassword")} className={inputClass(Boolean(errors.confirmPassword))} />
      </FormField>
      <button type="submit" disabled={accept.isPending} className={`${PRIMARY_BUTTON} w-full justify-center py-2.5`}>
        {accept.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Create account and confirm
      </button>
    </form>
  );
};
