import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { settlementAccountSchema, type SettlementAccountForm as SettlementValues } from "@/schemas/fees";
import type { SettlementAccountInput } from "@/types/payment";

interface SettlementAccountFormProps {
  isPending: boolean;
  onSubmit: (input: SettlementAccountInput) => void;
}

/** The school's bank, registered with Bachs as where its wallet withdrawals are paid; stored encrypted, shown back as the last four digits. */
export const SettlementAccountForm = ({ isPending, onSubmit }: SettlementAccountFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SettlementValues>({
    resolver: zodResolver(settlementAccountSchema),
  });

  const submit = (values: SettlementValues): void => {
    onSubmit(values);
    reset({ businessName: values.businessName, bankCode: "", accountNumber: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-3" autoComplete="off">
      <label className="block text-[13px] font-medium sm:col-span-3">
        Account name
        <input {...register("businessName")} className={inputClass(!!errors.businessName)} />
        {errors.businessName && <span className="mt-1 block text-xs text-destructive">{errors.businessName.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Bank code
        <input inputMode="numeric" placeholder="058" {...register("bankCode")} className={inputClass(!!errors.bankCode)} />
        {errors.bankCode && <span className="mt-1 block text-xs text-destructive">{errors.bankCode.message}</span>}
      </label>
      <label className="block text-[13px] font-medium sm:col-span-2">
        Account number
        <input inputMode="numeric" {...register("accountNumber")} className={inputClass(!!errors.accountNumber)} />
        {errors.accountNumber && <span className="mt-1 block text-xs text-destructive">{errors.accountNumber.message}</span>}
      </label>
      <div className="flex justify-end sm:col-span-3">
        <Button type="submit" variant="secondary" disabled={isPending}>Create sub-account</Button>
      </div>
    </form>
  );
};
