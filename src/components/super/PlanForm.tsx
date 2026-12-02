import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { EMPTY_PLAN_FORM, planInputOf, planToForm } from "@/lib/billing-forms";
import { FEATURE_GROUPS, FEATURE_LABELS } from "@/lib/features";
import { inputClass } from "@/lib/form-styles";
import { planSchema, type PlanForm as PlanValues } from "@/schemas/billing";
import type { Plan, PlanInput } from "@/types/billing";

interface PlanFormProps {
  plan: Plan | null;
  isPending: boolean;
  onSubmit: (input: PlanInput) => void;
  onCancel: () => void;
}

const fieldError = (message?: string) =>
  message && <span className="mt-1 block text-xs text-destructive">{message}</span>;

/** A plan: per-student session price, per-enrolment bands for academies, credits and the features it switches on. */
export const PlanForm = ({ plan, isPending, onSubmit, onCancel }: PlanFormProps) => {
  const { register, control, handleSubmit, formState: { errors } } = useForm<PlanValues>({
    resolver: zodResolver(planSchema),
    defaultValues: plan ? planToForm(plan) : EMPTY_PLAN_FORM,
  });
  const bands = useFieldArray({ control, name: "bands" });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(planInputOf(values)))} className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[13px] font-medium">
          Name
          <input {...register("name")} className={inputClass(!!errors.name)} />
          {fieldError(errors.name?.message)}
        </label>
        <label className="block text-[13px] font-medium">
          Code
          <input placeholder="starter" {...register("code")} className={inputClass(!!errors.code)} />
          {fieldError(errors.code?.message)}
        </label>
        <label className="block text-[13px] font-medium">
          Price per student per session (₦)
          <input inputMode="decimal" {...register("pricePerStudent")} className={inputClass(!!errors.pricePerStudent)} />
          {fieldError(errors.pricePerStudent?.message)}
        </label>
        <label className="block text-[13px] font-medium">
          Price of one top-up credit (₦)
          <input inputMode="decimal" {...register("creditPrice")} className={inputClass(!!errors.creditPrice)} />
          {fieldError(errors.creditPrice?.message)}
        </label>
        <label className="block text-[13px] font-medium">
          Credits included with each paid invoice
          <input inputMode="numeric" {...register("includedCredits")} className={inputClass(!!errors.includedCredits)} />
          {fieldError(errors.includedCredits?.message)}
        </label>
        <label className="flex items-center gap-2 self-end pb-2 text-[13px] font-medium">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-primary" />
          Offered to schools
        </label>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-[13px] font-medium">Academy price per enrolment, by programme length</legend>
        {bands.fields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-[1fr_1fr_auto] items-start gap-2">
            <input inputMode="numeric" aria-label="Up to days" placeholder="Up to days (blank = longer)" {...register(`bands.${index}.maxDays`)} className={inputClass(!!errors.bands?.[index]?.maxDays)} />
            <input inputMode="decimal" aria-label="Price per learner (₦)" placeholder="Price per learner (₦)" {...register(`bands.${index}.price`)} className={inputClass(!!errors.bands?.[index]?.price)} />
            <Button size="icon" variant="ghost" aria-label="Remove band" disabled={bands.fields.length === 1} onClick={() => bands.remove(index)}>
              <X />
            </Button>
          </div>
        ))}
        {fieldError(errors.bands?.root?.message ?? errors.bands?.message)}
        <Button size="sm" variant="ghost" onClick={() => bands.append({ maxDays: "", price: "" })}><Plus /> Add a band</Button>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-[13px] font-medium">Features on this plan</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURE_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{group.title}</p>
              {group.features.map((feature) => (
                <label key={feature} className="flex items-center gap-2 py-0.5 text-sm">
                  <input type="checkbox" value={feature} {...register("features")} className="h-4 w-4 accent-primary" />
                  {FEATURE_LABELS[feature]}
                </label>
              ))}
            </div>
          ))}
        </div>
      </fieldset>

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isPending}>{plan ? "Save plan" : "Create plan"}</Button>
      </div>
    </form>
  );
};
