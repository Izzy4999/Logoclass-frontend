import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "@/components/academic/FormField";
import { useSaveStandingRule, useStandingRule } from "@/hooks/useStandingRule";
import { CARD, SECONDARY_BUTTON, inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { standingRuleSchema, type StandingRuleForm as RuleValues } from "@/schemas/academic-records";

export const StandingRuleForm = () => {
  const rule = useStandingRule();
  const save = useSaveStandingRule();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<RuleValues>({
    resolver: zodResolver(standingRuleSchema),
    defaultValues: { minGoodStandingCgpa: "" },
  });

  useEffect(() => {
    if (rule.data) reset(rule.data);
  }, [rule.data, reset]);

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} className={cn(CARD, "flex flex-wrap items-end gap-3 p-5")}>
      <FormField label="Probation below CGPA" htmlFor="standing-rule" error={errors.minGoodStandingCgpa?.message}>
        <input id="standing-rule" inputMode="decimal" {...register("minGoodStandingCgpa")} className={cn(inputClass(Boolean(errors.minGoodStandingCgpa)), "w-28 tabular-nums")} />
      </FormField>
      <button type="submit" disabled={save.isPending || rule.isLoading} className={SECONDARY_BUTTON}>Save</button>
    </form>
  );
};
