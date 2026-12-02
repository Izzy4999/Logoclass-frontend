import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useSetUnlockRule } from "@/hooks/useSetUnlockRule";
import { UNLOCK_RULE_LABEL, UNLOCK_RULES } from "@/lib/academy";
import { toDateTimeInput } from "@/lib/course-registration";
import { SECONDARY_BUTTON, inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { unlockRuleSchema, type UnlockRuleForm as UnlockValues } from "@/schemas/academy";
import type { CurriculumNode } from "@/types/academic";

const valuesOf = (node: CurriculumNode): UnlockValues => ({
  unlockRule: node.unlockRule ?? "OPEN",
  unlockAt: toDateTimeInput(node.unlockAt),
  unlockAfterDays: node.unlockAfterDays == null ? "" : String(node.unlockAfterDays),
  unlockMinScore: node.unlockMinScore == null ? "" : String(Number(node.unlockMinScore)),
});

export const ModuleUnlockForm = ({ node, position }: { node: CurriculumNode; position: number }) => {
  const save = useSetUnlockRule(node.id);
  const { register, handleSubmit, watch, formState: { errors, isDirty } } = useForm<UnlockValues>({
    resolver: zodResolver(unlockRuleSchema),
    defaultValues: valuesOf(node),
  });
  const rule = watch("unlockRule");

  const submit = (form: UnlockValues): void =>
    save.mutate({
      unlockRule: form.unlockRule,
      ...(form.unlockRule === "ON_DATE" && { unlockAt: new Date(form.unlockAt).toISOString() }),
      ...(form.unlockRule === "DAYS_AFTER_START" && { unlockAfterDays: Number(form.unlockAfterDays) }),
      ...(form.unlockRule === "MIN_SCORE" && { unlockMinScore: Number(form.unlockMinScore) }),
    });

  const fieldError = errors.unlockAt?.message ?? errors.unlockAfterDays?.message ?? errors.unlockMinScore?.message;

  return (
    <li className="py-3">
      <form onSubmit={handleSubmit(submit)} className="flex flex-wrap items-center gap-2">
        <span className="w-6 text-sm tabular-nums text-muted-foreground">{position}</span>
        <span className="min-w-40 flex-1 text-sm font-medium">{node.title}</span>
        <select aria-label={`When ${node.title} opens`} {...register("unlockRule")} className={cn(inputClass(false), "mt-0 w-60")}>
          {UNLOCK_RULES.map((r) => (
            <option key={r} value={r}>{UNLOCK_RULE_LABEL[r]}</option>
          ))}
        </select>
        {rule === "ON_DATE" && (
          <input type="datetime-local" aria-label="Opens on" {...register("unlockAt")} className={cn(inputClass(Boolean(errors.unlockAt)), "mt-0 w-52")} />
        )}
        {rule === "DAYS_AFTER_START" && (
          <input inputMode="numeric" aria-label="Days after start" placeholder="Days" {...register("unlockAfterDays")} className={cn(inputClass(Boolean(errors.unlockAfterDays)), "mt-0 w-24")} />
        )}
        {rule === "MIN_SCORE" && (
          <input inputMode="decimal" aria-label="Minimum score" placeholder="%" {...register("unlockMinScore")} className={cn(inputClass(Boolean(errors.unlockMinScore)), "mt-0 w-24")} />
        )}
        <button type="submit" disabled={save.isPending || !isDirty} className={SECONDARY_BUTTON}>Save</button>
      </form>
      {fieldError && <p className="ml-8 mt-1 text-xs text-destructive">{fieldError}</p>}
    </li>
  );
};
