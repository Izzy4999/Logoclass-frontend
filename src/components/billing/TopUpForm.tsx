import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { formatMinor } from "@/lib/money";
import { topUpSchema, type TopUpForm as TopUpValues } from "@/schemas/billing";

interface TopUpFormProps {
  creditPriceMinor: number;
  currency: string;
  isPending: boolean;
  onSubmit: (credits: number) => void;
}

/** Buys credits at the plan's credit price; payment happens on Bachs's checkout page. */
export const TopUpForm = ({ creditPriceMinor, currency, isPending, onSubmit }: TopUpFormProps) => {
  const { register, control, handleSubmit, formState: { errors } } = useForm<TopUpValues>({
    resolver: zodResolver(topUpSchema),
    defaultValues: { credits: "" },
  });
  const credits = Number(useWatch({ control, name: "credits" })) || 0;

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(Number(values.credits)))} className="mt-4 space-y-2">
      <label className="block text-[13px] font-medium">
        Buy credits
        <input inputMode="numeric" placeholder="500" {...register("credits")} className={inputClass(!!errors.credits)} />
        {errors.credits && <span className="mt-1 block text-xs text-destructive">{errors.credits.message}</span>}
      </label>
      <Button type="submit" size="sm" disabled={isPending} className="w-full">
        Pay {formatMinor(credits * creditPriceMinor, currency)}
      </Button>
    </form>
  );
};
