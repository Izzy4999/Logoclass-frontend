import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { useCurrentAcademicYear } from "@/hooks/useCurrentAcademicYear";
import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useFeeMutations } from "@/hooks/useFeeCatalog";
import { inputClass } from "@/lib/form-styles";
import { majorToMinor, minorToMajorInput } from "@/lib/money";
import { FEE_CATEGORIES, feeSchema, type FeeForm as FeeValues } from "@/schemas/fees";
import type { Fee, FeeInput } from "@/types/payment";

const MINOR_PER_MAJOR = 100;

const defaultsFor = (fee?: Fee): FeeValues => ({
  name: fee?.name ?? "",
  amount: fee ? minorToMajorInput(Math.round(fee.amount * MINOR_PER_MAJOR)) : "",
  category: fee?.category ?? "SCHOOL_FEES",
  gradeLevelId: fee?.gradeLevelId ?? "",
  termId: fee?.termId ?? "",
  dueDate: fee?.dueDate?.slice(0, 10) ?? "",
  description: fee?.description ?? "",
  isActive: fee?.isActive ?? true,
});

interface FeeFormProps {
  fee?: Fee;
  onDone: () => void;
}

/** A fee in the school's list; invoices copy its name and amount into a line when they are created. */
export const FeeForm = ({ fee, onDone }: FeeFormProps) => {
  const { save } = useFeeMutations();
  const { currentYear } = useCurrentAcademicYear();
  const { data: terms = [] } = useCurrentTerms();
  const { data: levels = [] } = useGradeLevels();
  const { register, handleSubmit, formState: { errors } } = useForm<FeeValues>({
    resolver: zodResolver(feeSchema),
    defaultValues: defaultsFor(fee),
  });

  const submit = (values: FeeValues): void => {
    const input: FeeInput = {
      name: values.name,
      amount: (majorToMinor(values.amount) ?? 0) / MINOR_PER_MAJOR,
      category: values.category,
      gradeLevelId: values.gradeLevelId || undefined,
      termId: values.termId || undefined,
      academicYearId: values.termId ? currentYear?.id : undefined,
      dueDate: values.dueDate || undefined,
      description: values.description || undefined,
      isActive: values.isActive,
    };
    save.mutate({ id: fee?.id, input }, { onSuccess: onDone });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-2">
      <label className="block text-[13px] font-medium sm:col-span-2">
        Name
        <input placeholder="First term tuition" {...register("name")} className={inputClass(!!errors.name)} />
        {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Amount (NGN)
        <input inputMode="decimal" {...register("amount")} className={inputClass(!!errors.amount)} />
        {errors.amount && <span className="mt-1 block text-xs text-destructive">{errors.amount.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Category
        <select {...register("category")} className={inputClass(!!errors.category)}>
          {FEE_CATEGORIES.map((c) => <option key={c} value={c}>{c.replace(/_/g, " ").toLowerCase()}</option>)}
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Level
        <select {...register("gradeLevelId")} className={inputClass(!!errors.gradeLevelId)}>
          <option value="">All levels</option>
          {levels.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Term
        <select {...register("termId")} className={inputClass(!!errors.termId)}>
          <option value="">Any term</option>
          {terms.map((term) => <option key={term.id} value={term.id}>{term.name}</option>)}
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Due date
        <input type="date" {...register("dueDate")} className={inputClass(!!errors.dueDate)} />
      </label>
      <label className="block text-[13px] font-medium sm:col-span-2">
        Description
        <textarea rows={2} {...register("description")} className={inputClass(!!errors.description)} />
      </label>
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" {...register("isActive")} className="h-4 w-4" /> Offered on new invoices
      </label>
      <div className="flex justify-end sm:col-span-2">
        <Button type="submit" disabled={save.isPending}>{fee ? "Save fee" : "Add fee"}</Button>
      </div>
    </form>
  );
};
