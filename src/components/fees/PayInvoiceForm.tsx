import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { usePayInvoice } from "@/hooks/usePayInvoice";
import { inputClass } from "@/lib/form-styles";
import { formatMinor, majorToMinor, minorToMajorInput } from "@/lib/money";
import { payAmountSchema, type PayAmountForm } from "@/schemas/fees";
import type { Invoice } from "@/types/payment";

interface PayInvoiceFormProps {
  invoice: Invoice;
  /** Set for a parent paying for a child; absent for a student paying their own. */
  studentId?: string;
}

/** Pays all or part of the balance on the provider's own page. Card details are never typed into Logoclass. */
export const PayInvoiceForm = ({ invoice, studentId }: PayInvoiceFormProps) => {
  const pay = usePayInvoice(studentId);
  const { register, handleSubmit, formState: { errors } } = useForm<PayAmountForm>({
    resolver: zodResolver(payAmountSchema),
    defaultValues: { amount: minorToMajorInput(invoice.balanceMinor) },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => pay.mutate({ invoiceId: invoice.id, amountMinor: majorToMinor(values.amount) ?? 0 }))}
      className="flex flex-wrap items-end gap-2"
    >
      <label className="block min-w-[10rem] flex-1 text-[13px] font-medium">
        Amount to pay ({invoice.currency})
        <input inputMode="decimal" {...register("amount")} className={inputClass(!!errors.amount)} />
        {errors.amount && <span className="mt-1 block text-xs text-destructive">{errors.amount.message}</span>}
      </label>
      <Button type="submit" disabled={pay.isPending}>
        Pay securely <ExternalLink />
      </Button>
      <p className="w-full text-xs text-muted-foreground">
        Up to {formatMinor(invoice.balanceMinor, invoice.currency)}. You finish on the payment provider's page and come back here.
      </p>
    </form>
  );
};
