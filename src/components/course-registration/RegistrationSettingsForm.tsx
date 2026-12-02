import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "@/components/academic/FormField";
import { useSaveRegistrationSettings } from "@/hooks/useSaveRegistrationSettings";
import { toDateTimeInput } from "@/lib/course-registration";
import { CARD, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { registrationSettingsSchema, type RegistrationSettingsForm as SettingsForm } from "@/schemas/course-registration";
import type { Term } from "@/types/class";

const formOf = (term: Term): SettingsForm => ({
  opensAt: toDateTimeInput(term.registrationOpensAt),
  closesAt: toDateTimeInput(term.registrationClosesAt),
  minCreditLoad: term.minCreditLoad == null ? "" : String(term.minCreditLoad),
  maxCreditLoad: term.maxCreditLoad == null ? "" : String(term.maxCreditLoad),
});

export const RegistrationSettingsForm = ({ term }: { term: Term }) => {
  const save = useSaveRegistrationSettings(term.id);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SettingsForm>({
    resolver: zodResolver(registrationSettingsSchema),
    defaultValues: formOf(term),
  });

  useEffect(() => reset(formOf(term)), [term, reset]);

  const submit = (form: SettingsForm): void =>
    save.mutate({
      opensAt: new Date(form.opensAt).toISOString(),
      closesAt: new Date(form.closesAt).toISOString(),
      minCreditLoad: Number(form.minCreditLoad),
      maxCreditLoad: Number(form.maxCreditLoad),
    });

  return (
    <form onSubmit={handleSubmit(submit)} className={`${CARD} space-y-4 p-5`}>
      <div>
        <h2 className="text-sm font-semibold">Window and credit load for {term.name}</h2>
        <p className="text-xs text-muted-foreground">Students can only register or change courses while the window is open.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FormField label="Opens *" htmlFor="registration-opens" error={errors.opensAt?.message}>
          <input id="registration-opens" type="datetime-local" {...register("opensAt")} className={inputClass(Boolean(errors.opensAt))} />
        </FormField>
        <FormField label="Closes *" htmlFor="registration-closes" error={errors.closesAt?.message}>
          <input id="registration-closes" type="datetime-local" {...register("closesAt")} className={inputClass(Boolean(errors.closesAt))} />
        </FormField>
        <FormField label="Minimum credit units *" htmlFor="registration-min" error={errors.minCreditLoad?.message}>
          <input id="registration-min" inputMode="numeric" {...register("minCreditLoad")} placeholder="15" className={inputClass(Boolean(errors.minCreditLoad))} />
        </FormField>
        <FormField label="Maximum credit units *" htmlFor="registration-max" error={errors.maxCreditLoad?.message}>
          <input id="registration-max" inputMode="numeric" {...register("maxCreditLoad")} placeholder="24" className={inputClass(Boolean(errors.maxCreditLoad))} />
        </FormField>
      </div>
      <div className="flex justify-end">
        <button type="submit" disabled={save.isPending} className={PRIMARY_BUTTON}>Save settings</button>
      </div>
    </form>
  );
};
