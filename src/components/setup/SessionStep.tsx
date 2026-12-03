import { useFormContext, useWatch } from "react-hook-form";

import { FormField } from "@/components/academic/FormField";
import { inputClass } from "@/lib/form-styles";
import type { QuickSetupForm } from "@/schemas/quick-setup";

const TERM_INDEXES = [0, 1, 2] as const;

export const SessionStep = () => {
  const { register, setValue, control, formState: { errors } } = useFormContext<QuickSetupForm>();
  // Set as a number by hand: RHF ignores valueAsNumber on radios and would store "0", failing the schema silently.
  const currentTerm = useWatch({ control, name: "year.currentTerm" });
  const yearErrors = errors.year;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <FormField label="Session" htmlFor="setup-year-name" error={yearErrors?.name?.message}>
          <input id="setup-year-name" {...register("year.name")} className={inputClass(Boolean(yearErrors?.name))} />
        </FormField>
        <FormField label="Starts" htmlFor="setup-year-start" error={yearErrors?.startDate?.message}>
          <input id="setup-year-start" type="date" {...register("year.startDate")} className={inputClass(Boolean(yearErrors?.startDate))} />
        </FormField>
        <FormField label="Ends" htmlFor="setup-year-end" error={yearErrors?.endDate?.message}>
          <input id="setup-year-end" type="date" {...register("year.endDate")} className={inputClass(Boolean(yearErrors?.endDate))} />
        </FormField>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Terms</legend>
        {TERM_INDEXES.map((index) => {
          const termErrors = yearErrors?.terms?.[index];
          return (
            <div key={index} className="grid items-end gap-3 rounded-lg border border-input p-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
              <FormField label="Name" htmlFor={`setup-term-${index}`} error={termErrors?.name?.message}>
                <input id={`setup-term-${index}`} {...register(`year.terms.${index}.name`)} className={inputClass(Boolean(termErrors?.name))} />
              </FormField>
              <FormField label="Starts" htmlFor={`setup-term-${index}-start`} error={termErrors?.startDate?.message}>
                <input id={`setup-term-${index}-start`} type="date" {...register(`year.terms.${index}.startDate`)} className={inputClass(Boolean(termErrors?.startDate))} />
              </FormField>
              <FormField label="Ends" htmlFor={`setup-term-${index}-end`} error={termErrors?.endDate?.message}>
                <input id={`setup-term-${index}-end`} type="date" {...register(`year.terms.${index}.endDate`)} className={inputClass(Boolean(termErrors?.endDate))} />
              </FormField>
              <label className="flex items-center gap-2 pb-2 text-xs text-muted-foreground">
                <input
                  type="radio"
                  name="setup-current-term"
                  checked={currentTerm === index}
                  onChange={() => setValue("year.currentTerm", index, { shouldValidate: true })}
                  className="accent-primary"
                />
                Running now
              </label>
            </div>
          );
        })}
      </fieldset>
    </div>
  );
};
