import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { NIGERIAN_BANKS, OTHER_BANK } from "@/lib/banks";
import { inputClass } from "@/lib/form-styles";
import { settlementAccountSchema, type SettlementAccountForm as SettlementValues } from "@/schemas/fees";
import type { SettlementAccountInput } from "@/types/payment";

interface SettlementAccountFormProps {
  isPending: boolean;
  onSubmit: (input: SettlementAccountInput) => void;
}

/** The school's bank, registered with Bachs as where its wallet withdrawals are paid; stored encrypted, shown back as the last four digits. */
export const SettlementAccountForm = ({ isPending, onSubmit }: SettlementAccountFormProps) => {
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<SettlementValues>({
    resolver: zodResolver(settlementAccountSchema),
    defaultValues: { bankCode: "" },
  });
  const isOtherBank = useWatch({ control, name: "bankCode" }) === OTHER_BANK;

  const submit = ({ businessName, bankCode, otherBankCode, accountNumber }: SettlementValues): void => {
    onSubmit({ businessName, accountNumber, bankCode: bankCode === OTHER_BANK ? otherBankCode ?? "" : bankCode });
    reset({ businessName, bankCode: "", otherBankCode: "", accountNumber: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-3" autoComplete="off">
      <label className="block text-[13px] font-medium sm:col-span-3">
        Account name
        <input {...register("businessName")} className={inputClass(!!errors.businessName)} />
        {errors.businessName && <span className="mt-1 block text-xs text-destructive">{errors.businessName.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Bank
        <select {...register("bankCode")} className={inputClass(!!errors.bankCode)}>
          <option value="" disabled>Choose your bank</option>
          {NIGERIAN_BANKS.map((bank) => (
            <option key={bank.code} value={bank.code}>{bank.name}</option>
          ))}
          <option value={OTHER_BANK}>Other bank (enter its code)</option>
        </select>
        {errors.bankCode && <span className="mt-1 block text-xs text-destructive">{errors.bankCode.message}</span>}
        {isOtherBank && (
          <>
            <input inputMode="numeric" placeholder="Bank code" aria-label="Bank code" {...register("otherBankCode")} className={`mt-2 ${inputClass(!!errors.otherBankCode)}`} />
            {errors.otherBankCode && <span className="mt-1 block text-xs text-destructive">{errors.otherBankCode.message}</span>}
          </>
        )}
      </label>
      <label className="block text-[13px] font-medium sm:col-span-2">
        Account number
        <input inputMode="numeric" {...register("accountNumber")} className={inputClass(!!errors.accountNumber)} />
        {errors.accountNumber && <span className="mt-1 block text-xs text-destructive">{errors.accountNumber.message}</span>}
      </label>
      <div className="flex justify-end sm:col-span-3">
        <Button type="submit" variant="secondary" disabled={isPending}>Save bank account</Button>
      </div>
    </form>
  );
};
