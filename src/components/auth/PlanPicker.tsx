import type { UseFormRegisterReturn } from "react-hook-form";
import { Check, Loader2 } from "lucide-react";

import { planPriceLabel } from "@/lib/billing";
import { cn } from "@/lib/utils";
import type { InstitutionType } from "@/types/academic";
import type { OfferedPlan } from "@/types/billing";

type Props = {
  plans: OfferedPlan[] | undefined;
  isLoading: boolean;
  isError: boolean;
  institutionType: InstitutionType;
  registration: UseFormRegisterReturn<"planId">;
  error?: string;
};

export function PlanPicker({ plans, isLoading, isError, institutionType, registration, error }: Props) {
  if (isLoading) {
    return (
      <p className="flex items-center gap-2 text-[13px] text-slate-500">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading plans…
      </p>
    );
  }
  if (isError || !plans?.length) {
    return (
      <p className="text-[13px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">
        {isError ? "We couldn't load the plans. Refresh the page to try again." : "No plans are open for sign-up yet. Please check back soon."}
      </p>
    );
  }

  return (
    <fieldset>
      <legend className="block text-[13px] font-semibold text-slate-700 mb-1.5">Choose a plan</legend>
      <div className="grid gap-2">
        {plans.map((plan) => (
          <label
            key={plan.id}
            className={cn(
              "group relative flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition-colors",
              "hover:border-slate-300 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50/60",
              "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500/30",
            )}
          >
            <input type="radio" value={plan.id} {...registration} className="peer sr-only" />
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white peer-checked:border-blue-600 peer-checked:bg-blue-600">
              <Check className="h-3 w-3 text-white" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-800">{plan.name}</span>
                <span className="text-[12px] text-slate-500">{plan.features.length} features</span>
              </span>
              <span className="block text-[13px] text-slate-600">{planPriceLabel(plan, institutionType)}</span>
              <span className="block text-[12px] text-slate-500">{plan.includedCredits} AI credits included each billing period</span>
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p className="text-[12px] text-red-500 mt-1.5 flex items-center gap-1">
          <span className="font-bold">!</span> {error}
        </p>
      )}
    </fieldset>
  );
}
