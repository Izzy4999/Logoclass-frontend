// Not rendered: own keys are switched off for now (see PaymentCollectionPanel).
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { ownKeysSchema, type OwnKeysForm as OwnKeysValues } from "@/schemas/fees";
import type { OwnKeysInput } from "@/types/payment";

interface OwnKeysFormProps {
  isPending: boolean;
  onSubmit: (input: OwnKeysInput) => void;
}

/** Keys are typed once, sent once and stored encrypted; the API never returns them. */
export const OwnKeysForm = ({ isPending, onSubmit }: OwnKeysFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<OwnKeysValues>({
    resolver: zodResolver(ownKeysSchema),
    defaultValues: { provider: "PAYSTACK" },
  });

  const submit = (values: OwnKeysValues): void => {
    onSubmit({
      provider: values.provider,
      secretKey: values.secretKey,
      publicKey: values.publicKey || undefined,
      webhookSecret: values.webhookSecret || undefined,
    });
    reset({ provider: values.provider, secretKey: "", publicKey: "", webhookSecret: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-2" autoComplete="off">
      <label className="block text-[13px] font-medium">
        Provider
        <select {...register("provider")} className={inputClass(!!errors.provider)}>
          <option value="PAYSTACK">Paystack</option>
          <option value="FLUTTERWAVE">Flutterwave</option>
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Secret key
        <input type="password" autoComplete="new-password" {...register("secretKey")} className={inputClass(!!errors.secretKey)} />
        {errors.secretKey && <span className="mt-1 block text-xs text-destructive">{errors.secretKey.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Public key (optional)
        <input {...register("publicKey")} className={inputClass(!!errors.publicKey)} />
      </label>
      <label className="block text-[13px] font-medium">
        Webhook hash (Flutterwave only)
        <input type="password" autoComplete="new-password" {...register("webhookSecret")} className={inputClass(!!errors.webhookSecret)} />
      </label>
      <div className="flex justify-end sm:col-span-2">
        <Button type="submit" variant="secondary" disabled={isPending}>Save keys</Button>
      </div>
    </form>
  );
};
