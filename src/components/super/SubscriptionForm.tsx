import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { BASIS_LABEL } from "@/lib/billing";
import { inputClass } from "@/lib/form-styles";
import { subscriptionSchema, type SubscriptionForm as SubscriptionValues } from "@/schemas/billing";
import type { BillingBasis, Plan, SubscriptionInput } from "@/types/billing";

interface SubscriptionFormProps {
  plans: Plan[];
  current: { planId: string; basis: BillingBasis } | null;
  isPending: boolean;
  onSubmit: (input: SubscriptionInput) => void;
}

const BASES: BillingBasis[] = ["PER_SESSION", "PER_ENROLMENT"];

/** Puts the school on a plan; a trial length starts a fresh trial from today. */
export const SubscriptionForm = ({ plans, current, isPending, onSubmit }: SubscriptionFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<SubscriptionValues>({
    resolver: zodResolver(subscriptionSchema),
    values: { planId: current?.planId ?? "", basis: current?.basis ?? "PER_SESSION", trialDays: "" },
  });

  const submit = (values: SubscriptionValues): void =>
    onSubmit({
      planId: values.planId,
      basis: values.basis,
      ...(values.trialDays !== "" && { trialDays: Number(values.trialDays) }),
    });

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-[1fr_1fr_8rem_auto] sm:items-end">
      <label className="block text-[13px] font-medium">
        Plan
        <select {...register("planId")} className={inputClass(!!errors.planId)}>
          <option value="">Choose a plan</option>
          {plans.filter((plan) => plan.isActive || plan.id === current?.planId).map((plan) => (
            <option key={plan.id} value={plan.id}>{plan.name}</option>
          ))}
        </select>
        {errors.planId && <span className="mt-1 block text-xs text-destructive">{errors.planId.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Billed
        <select {...register("basis")} className={inputClass(!!errors.basis)}>
          {BASES.map((basis) => <option key={basis} value={basis}>{BASIS_LABEL[basis]}</option>)}
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Trial days
        <input inputMode="numeric" placeholder="None" {...register("trialDays")} className={inputClass(!!errors.trialDays)} />
        {errors.trialDays && <span className="mt-1 block text-xs text-destructive">{errors.trialDays.message}</span>}
      </label>
      <Button type="submit" variant="secondary" disabled={isPending}>Save plan</Button>
    </form>
  );
};
