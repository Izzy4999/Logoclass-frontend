import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { useBanks, useResolvedAccountName } from "@/hooks/useBankDirectory";
import { inputClass } from "@/lib/form-styles";
import { settlementAccountSchema, type SettlementAccountForm as SettlementValues } from "@/schemas/fees";
import type { SettlementAccountInput } from "@/types/payment";

interface SettlementAccountFormProps {
  isPending: boolean;
  onSubmit: (input: SettlementAccountInput) => void;
  /** Set on the super-admin panel; the school's own Settings leaves it out. */
  tenantId?: string;
}

/** The school's bank, registered with Bachs as where its wallet withdrawals are paid; stored encrypted, shown back as the last four digits. */
export const SettlementAccountForm = ({ isPending, onSubmit, tenantId }: SettlementAccountFormProps) => {
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<SettlementValues>({
    resolver: zodResolver(settlementAccountSchema),
    defaultValues: { bankCode: "", accountNumber: "" },
  });
  const [bankCode, accountNumber] = useWatch({ control, name: ["bankCode", "accountNumber"] });
  const banks = useBanks(tenantId);
  const accountName = useResolvedAccountName(bankCode, accountNumber, tenantId);

  const submit = (values: SettlementValues): void => {
    if (!accountName.data) return;
    onSubmit({ ...values, businessName: accountName.data });
    reset({ bankCode: "", accountNumber: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-2" autoComplete="off">
      <label className="block text-[13px] font-medium">
        Bank
        <select {...register("bankCode")} disabled={banks.isLoading} className={inputClass(!!errors.bankCode)}>
          <option value="" disabled>{banks.isLoading ? "Loading banks…" : "Choose your bank"}</option>
          {banks.data?.map((bank) => (
            <option key={bank.code} value={bank.code}>{bank.name}</option>
          ))}
        </select>
        {errors.bankCode && <span className="mt-1 block text-xs text-destructive">{errors.bankCode.message}</span>}
        {banks.isError && <span className="mt-1 block text-xs text-destructive">The bank list could not be loaded. Refresh to try again.</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Account number
        <input inputMode="numeric" maxLength={10} {...register("accountNumber")} className={inputClass(!!errors.accountNumber)} />
        {errors.accountNumber && <span className="mt-1 block text-xs text-destructive">{errors.accountNumber.message}</span>}
      </label>
      <p aria-live="polite" className="text-sm sm:col-span-2">
        {accountName.isFetching && <span className="text-muted-foreground">Checking the account…</span>}
        {!accountName.isFetching && accountName.data && <span className="font-medium">{accountName.data}</span>}
        {!accountName.isFetching && accountName.isSuccess && !accountName.data && (
          <span className="text-destructive">We couldn't find this account. Check the bank and number.</span>
        )}
        {accountName.isError && <span className="text-destructive">The account could not be checked. Try again shortly.</span>}
      </p>
      <div className="flex justify-end sm:col-span-2">
        <Button type="submit" variant="secondary" disabled={isPending || !accountName.data}>Save bank account</Button>
      </div>
    </form>
  );
};
