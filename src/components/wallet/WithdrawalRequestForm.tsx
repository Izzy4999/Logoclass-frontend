import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { majorToMinor } from "@/lib/money";
import { withdrawalSchema, type WithdrawalForm } from "@/schemas/wallet";

interface WithdrawalRequestFormProps {
  availableMinor: number;
  isPending: boolean;
  onSubmit: (amountMinor: number) => void;
}

/** An amount in naira, checked against what is available before it is sent. */
export const WithdrawalRequestForm = ({ availableMinor, isPending, onSubmit }: WithdrawalRequestFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<WithdrawalForm>({
    resolver: zodResolver(withdrawalSchema(availableMinor)),
  });

  const submit = (values: WithdrawalForm): void => {
    onSubmit(majorToMinor(values.amount)!);
    reset({ amount: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="mt-4 space-y-2" autoComplete="off">
      <label className="block text-[13px] font-medium">
        Amount to withdraw (₦)
        <input inputMode="decimal" placeholder="0.00" {...register("amount")} className={inputClass(!!errors.amount)} />
      </label>
      {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
      <Button type="submit" size="sm" disabled={isPending || availableMinor <= 0}>
        Request withdrawal
      </Button>
    </form>
  );
};
