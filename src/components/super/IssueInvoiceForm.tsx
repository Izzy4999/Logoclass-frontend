import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { issueInputOf } from "@/lib/billing-forms";
import { inputClass } from "@/lib/form-styles";
import { issueInvoiceSchema, type IssueInvoiceForm as IssueValues } from "@/schemas/billing";
import type { BillingBasis, IssueInvoiceInput } from "@/types/billing";

interface IssueInvoiceFormProps {
  basis: BillingBasis;
  isPending: boolean;
  onSubmit: (input: IssueInvoiceInput) => void;
}

const NEW_ROW = { lengthDays: "", learners: "" };

/** Per session: students enrolled this session (or a count agreed with the school). Per enrolment: learners by programme length. */
export const IssueInvoiceForm = ({ basis, isPending, onSubmit }: IssueInvoiceFormProps) => {
  const perEnrolment = basis === "PER_ENROLMENT";
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<IssueValues>({
    resolver: zodResolver(issueInvoiceSchema),
    defaultValues: { dueAt: "", studentCount: "", enrolments: perEnrolment ? [NEW_ROW] : [] },
  });
  const rows = useFieldArray({ control, name: "enrolments" });

  const submit = (values: IssueValues): void => {
    onSubmit(issueInputOf(values, basis));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[13px] font-medium">
          Due on
          <input type="date" {...register("dueAt")} className={inputClass(!!errors.dueAt)} />
          {errors.dueAt && <span className="mt-1 block text-xs text-destructive">{errors.dueAt.message}</span>}
        </label>
        {!perEnrolment && (
          <label className="block text-[13px] font-medium">
            Students
            <input inputMode="numeric" placeholder="Enrolled this session" {...register("studentCount")} className={inputClass(!!errors.studentCount)} />
            {errors.studentCount && <span className="mt-1 block text-xs text-destructive">{errors.studentCount.message}</span>}
          </label>
        )}
      </div>

      {perEnrolment && (
        <fieldset className="space-y-2">
          <legend className="text-[13px] font-medium">Enrolments by programme length</legend>
          {rows.fields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-[1fr_1fr_auto] items-start gap-2">
              <input inputMode="numeric" aria-label="Programme length in days" placeholder="Days long" {...register(`enrolments.${index}.lengthDays`)} className={inputClass(!!errors.enrolments?.[index]?.lengthDays)} />
              <input inputMode="numeric" aria-label="Learners" placeholder="Learners" {...register(`enrolments.${index}.learners`)} className={inputClass(!!errors.enrolments?.[index]?.learners)} />
              <Button size="icon" variant="ghost" aria-label="Remove row" disabled={rows.fields.length === 1} onClick={() => rows.remove(index)}>
                <X />
              </Button>
            </div>
          ))}
          <Button size="sm" variant="ghost" onClick={() => rows.append(NEW_ROW)}><Plus /> Add a programme length</Button>
        </fieldset>
      )}

      <div className="flex justify-end">
        <Button type="submit" variant="secondary" disabled={isPending}>Issue invoice</Button>
      </div>
    </form>
  );
};
