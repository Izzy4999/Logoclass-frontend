import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { useAcceptGuardianInvite } from "@/hooks/useGuardianInvite";
import { inputClass, PRIMARY_BUTTON } from "@/lib/form-styles";
import { existingAccountInviteSchema, type ExistingAccountInviteForm as ExistingAccountForm } from "@/schemas/guardian";
import type { GuardianInvitePreview } from "@/types/guardian";

interface ExistingAccountInviteFormProps {
  token: string;
  preview: GuardianInvitePreview;
  onConfirmed: () => void;
}

export const ExistingAccountInviteForm = ({ token, preview, onConfirmed }: ExistingAccountInviteFormProps) => {
  const accept = useAcceptGuardianInvite();
  const { register, handleSubmit, formState: { errors } } = useForm<ExistingAccountForm>({
    resolver: zodResolver(existingAccountInviteSchema),
    defaultValues: { password: "" },
  });

  const submit = (form: ExistingAccountForm): void => {
    accept.mutate({ token, password: form.password }, { onSuccess: onConfirmed });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-3">
      <p className="text-sm text-muted-foreground">
        You already have a parent account as <span className="font-medium text-foreground">{preview.email}</span>. Enter its password to add{" "}
        {preview.studentFirstName} to it.
      </p>
      <FormField label="Password" htmlFor="invite-existing-password" error={errors.password?.message}>
        <input
          id="invite-existing-password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
          className={inputClass(Boolean(errors.password))}
        />
      </FormField>
      <button type="submit" disabled={accept.isPending} className={`${PRIMARY_BUTTON} w-full justify-center py-2.5`}>
        {accept.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Confirm link
      </button>
    </form>
  );
};
