import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { useInvoiceMutations } from "@/hooks/useInvoiceMutations";
import { MANUAL_METHODS, PAYMENT_METHOD_LABEL } from "@/lib/fees";
import { inputClass } from "@/lib/form-styles";
import { formatMinor, majorToMinor } from "@/lib/money";
import { recordPaymentSchema, type RecordPaymentForm as RecordPaymentValues } from "@/schemas/fees";
import type { Invoice } from "@/types/payment";

/** Cash or bank money the bursar received. Each submit carries a fresh ID, so a double click records one payment. */
export const RecordPaymentForm = ({ invoice }: { invoice: Invoice }) => {
  const { recordPayment } = useInvoiceMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<RecordPaymentValues>({
    resolver: zodResolver(recordPaymentSchema),
    defaultValues: { method: "CASH" },
  });

  const submit = (values: RecordPaymentValues): void =>
    recordPayment.mutate(
      {
        invoiceId: invoice.id,
        input: {
          id: crypto.randomUUID(),
          amountMinor: majorToMinor(values.amount) ?? 0,
          method: values.method,
          paidAt: values.paidAt || undefined,
          note: values.note || undefined,
        },
      },
      { onSuccess: () => reset({ method: values.method, amount: "", note: "", paidAt: "" }) },
    );

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 sm:grid-cols-2">
      <label className="block text-[13px] font-medium">
        Amount ({invoice.currency})
        <input inputMode="decimal" placeholder={`Up to ${formatMinor(invoice.balanceMinor, invoice.currency)}`} {...register("amount")} className={inputClass(!!errors.amount)} />
        {errors.amount && <span className="mt-1 block text-xs text-destructive">{errors.amount.message}</span>}
      </label>
      <label className="block text-[13px] font-medium">
        Method
        <select {...register("method")} className={inputClass(!!errors.method)}>
          {MANUAL_METHODS.map((method) => <option key={method} value={method}>{PAYMENT_METHOD_LABEL[method]}</option>)}
        </select>
      </label>
      <label className="block text-[13px] font-medium">
        Received on
        <input type="date" {...register("paidAt")} className={inputClass(!!errors.paidAt)} />
      </label>
      <label className="block text-[13px] font-medium">
        Note
        <input placeholder="Teller or transfer reference" {...register("note")} className={inputClass(!!errors.note)} />
        {errors.note && <span className="mt-1 block text-xs text-destructive">{errors.note.message}</span>}
      </label>
      <div className="sm:col-span-2 flex justify-end">
        <Button type="submit" disabled={recordPayment.isPending}>Record and receipt</Button>
      </div>
    </form>
  );
};
