import { useState } from "react";
import { Link } from "react-router-dom";
import { Undo2 } from "lucide-react";

import { ReasonForm } from "@/components/fees/ReasonForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { useInvoiceMutations } from "@/hooks/useInvoiceMutations";
import { usePermissions } from "@/hooks/usePermissions";
import { PAYMENT_METHOD_LABEL } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { Invoice, InvoicePayment } from "@/types/payment";

interface InvoicePaymentsListProps {
  invoice: Invoice;
  /** Where a receipt opens for this reader. */
  receiptHref: (receiptId: string) => string;
}

const COUNTED = "PAID";

/** Counted payments carry the foil seal and their receipt; reversed ones stay listed, struck through. */
export const InvoicePaymentsList = ({ invoice, receiptHref }: InvoicePaymentsListProps) => {
  const [reversing, setReversing] = useState<string | null>(null);
  const { reversePayment } = useInvoiceMutations();
  const { can } = usePermissions();
  const canReverse = can("REVERSE_PAYMENTS");
  const counted = invoice.payments.filter((p) => p.status === COUNTED);

  if (counted.length === 0) return <p className="text-sm text-muted-foreground">No payments recorded yet.</p>;

  const row = (payment: InvoicePayment) => (
    <li key={payment.id} className="py-3">
      <div className="flex items-center gap-3">
        <StatusSeal state={payment.reversal ? "pending" : "sealed"} size="sm" label={payment.reversal ? "Reversed" : "Paid"} />
        <div className="min-w-0 flex-1">
          <p className={payment.reversal ? "text-sm font-semibold tabular-nums line-through text-muted-foreground" : "text-sm font-semibold tabular-nums"}>
            {formatMinor(payment.amountMinor, payment.currency)}
          </p>
          <p className="text-xs text-muted-foreground">
            {PAYMENT_METHOD_LABEL[payment.method]} · {payment.paidAt ? formatDate(payment.paidAt) : formatDate(payment.createdAt)}
            {payment.note ? ` · ${payment.note}` : ""}
          </p>
        </div>
        {payment.reversal && <Badge tone="danger">Reversed</Badge>}
        {payment.receipt && (
          <Link to={receiptHref(payment.receipt.id)} className="text-sm font-medium text-primary hover:underline">
            Receipt #{payment.receipt.number}
          </Link>
        )}
        {canReverse && !payment.reversal && (
          <Button variant="ghost" size="icon" aria-label="Reverse this payment" onClick={() => setReversing(payment.id)}>
            <Undo2 />
          </Button>
        )}
      </div>
      {payment.reversal && <p className="mt-1 pl-9 text-xs text-muted-foreground">Reason: {payment.reversal.reason}</p>}
      {reversing === payment.id && (
        <div className="mt-3 pl-9">
          <ReasonForm
            label="Why is this payment being reversed?"
            submitLabel="Reverse payment"
            danger
            isPending={reversePayment.isPending}
            onCancel={() => setReversing(null)}
            onSubmit={(reason) => reversePayment.mutate({ paymentId: payment.id, reason }, { onSuccess: () => setReversing(null) })}
          />
        </div>
      )}
    </li>
  );

  return <ul className="divide-y divide-border">{counted.map(row)}</ul>;
};
