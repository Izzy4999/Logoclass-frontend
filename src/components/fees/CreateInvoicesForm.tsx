import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";

import { StudentPicker } from "@/components/fees/StudentPicker";
import { Button } from "@/components/ui/Button";
import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import { useFeeOptions } from "@/hooks/useFeeOptions";
import { useInvoiceMutations } from "@/hooks/useInvoiceMutations";
import { inputClass } from "@/lib/form-styles";
import { feeAmountToMinor, formatMinor, majorToMinor } from "@/lib/money";
import { createInvoicesSchema, type CreateInvoicesForm as CreateInvoicesValues } from "@/schemas/fees";
import type { CreateInvoicesInput } from "@/types/payment";

const EMPTY_LINE = { feeId: "", description: "", amount: "" };

const toInput = (values: CreateInvoicesValues): CreateInvoicesInput => ({
  studentIds: values.students.map((s) => s.id),
  termId: values.termId || undefined,
  dueDate: values.dueDate || undefined,
  note: values.note || undefined,
  lines: values.lines.map((line) =>
    line.feeId
      ? { feeId: line.feeId }
      : { description: line.description, amountMinor: majorToMinor(line.amount ?? "") ?? 0 },
  ),
});

/** One draft invoice per chosen student, all with the same lines. Drafts are reviewed and issued separately. */
export const CreateInvoicesForm = ({ onDone }: { onDone: () => void }) => {
  const { data: terms = [] } = useCurrentTerms();
  const { data: fees = [] } = useFeeOptions();
  const { create } = useInvoiceMutations();
  const { control, register, handleSubmit, formState: { errors } } = useForm<CreateInvoicesValues>({
    resolver: zodResolver(createInvoicesSchema),
    defaultValues: { students: [], lines: [EMPTY_LINE] },
  });
  const lines = useFieldArray({ control, name: "lines" });
  const watched = useWatch({ control, name: "lines" });
  const totalMinor = watched.reduce((sum, line) => {
    const fee = fees.find((f) => f.id === line.feeId);
    return sum + (fee ? feeAmountToMinor(fee.amount) : (majorToMinor(line.amount ?? "") ?? 0));
  }, 0);

  return (
    <form onSubmit={handleSubmit((values) => create.mutate(toInput(values), { onSuccess: onDone }))} className="space-y-5">
      <div>
        <p className="mb-1 text-[13px] font-medium">Students</p>
        <Controller
          control={control}
          name="students"
          render={({ field }) => <StudentPicker value={field.value} onChange={field.onChange} hasError={!!errors.students} />}
        />
        {errors.students && <p className="mt-1 text-xs text-destructive">{errors.students.message}</p>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[13px] font-medium">
          Term (its report card can wait on this invoice)
          <select {...register("termId")} className={inputClass(!!errors.termId)}>
            <option value="">No term</option>
            {terms.map((term) => <option key={term.id} value={term.id}>{term.name}</option>)}
          </select>
        </label>
        <label className="block text-[13px] font-medium">
          Due date
          <input type="date" {...register("dueDate")} className={inputClass(!!errors.dueDate)} />
        </label>
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-1 text-[13px] font-medium">Lines</legend>
        {lines.fields.map((field, index) => {
          const fromFee = !!watched[index]?.feeId;
          const lineError = errors.lines?.[index]?.description?.message;
          return (
            <div key={field.id} className="grid items-start gap-2 sm:grid-cols-[1.2fr_1fr_0.7fr_auto]">
              <select {...register(`lines.${index}.feeId`)} aria-label="Fee" className={inputClass(false)}>
                <option value="">Custom line…</option>
                {fees.map((fee) => <option key={fee.id} value={fee.id}>{fee.name} · {formatMinor(feeAmountToMinor(fee.amount), fee.currency)}</option>)}
              </select>
              <input {...register(`lines.${index}.description`)} disabled={fromFee} placeholder="Description" aria-label="Description" className={inputClass(!!lineError)} />
              <input {...register(`lines.${index}.amount`)} disabled={fromFee} inputMode="decimal" placeholder="Amount" aria-label="Amount" className={inputClass(!!lineError)} />
              <Button variant="ghost" size="icon" aria-label="Remove line" disabled={lines.fields.length === 1} onClick={() => lines.remove(index)}>
                <Trash2 />
              </Button>
              {lineError && <p className="text-xs text-destructive sm:col-span-4">{lineError}</p>}
            </div>
          );
        })}
        <Button variant="secondary" size="sm" onClick={() => lines.append(EMPTY_LINE)}>
          <Plus /> Add line
        </Button>
      </fieldset>

      <label className="block text-[13px] font-medium">
        Note on the invoice
        <input {...register("note")} className={inputClass(!!errors.note)} />
      </label>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">
          Each invoice: <span className="font-semibold tabular-nums text-foreground">{formatMinor(totalMinor)}</span>
        </p>
        <Button type="submit" disabled={create.isPending}>Create drafts</Button>
      </div>
    </form>
  );
};
