import { useState } from "react";
import { Link } from "react-router-dom";

import { InvoiceStatusBadge } from "@/components/fees/InvoiceStatusBadge";
import { InvoiceTotals } from "@/components/fees/InvoiceTotals";
import { PayInvoiceForm } from "@/components/fees/PayInvoiceForm";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { PAYMENT_METHOD_LABEL } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { Invoice } from "@/types/payment";

interface StudentInvoiceCardProps {
  invoice: Invoice;
  /** Where a receipt opens for this reader. */
  receiptHref: (receiptId: string) => string;
  studentId?: string;
}

/** What a student or parent sees of one invoice: the lines, what is left, the receipts, and a way to pay. */
export const StudentInvoiceCard = ({ invoice, receiptHref, studentId }: StudentInvoiceCardProps) => {
  const [paying, setPaying] = useState(false);
  const owing = invoice.status === "ISSUED" && invoice.balanceMinor > 0;
  const receipted = invoice.payments.filter((p) => p.receipt);

  return (
    <Panel>
      <PanelHeader
        title={`Invoice #${invoice.number}`}
        description={`${invoice.term?.name ?? "No term"} · ${invoice.dueDate ? `Due ${formatDate(invoice.dueDate)}` : "No due date"}`}
        action={<InvoiceStatusBadge invoice={invoice} />}
      />
      <div className="space-y-4 px-5 pb-5 pt-4 sm:px-6">
        <ul className="divide-y divide-border text-sm">
          {invoice.lines.map((line) => (
            <li key={line.id} className="flex justify-between gap-4 py-2">
              <span>{line.description}</span>
              <span className="tabular-nums">{formatMinor(line.amountMinor, invoice.currency)}</span>
            </li>
          ))}
        </ul>
        <InvoiceTotals invoice={invoice} />
        {receipted.length > 0 && (
          <ul className="space-y-2">
            {receipted.map((payment) => (
              <li key={payment.id} className="flex items-center gap-3 text-sm">
                <StatusSeal state={payment.reversal ? "pending" : "sealed"} size="sm" label={payment.reversal ? "Reversed" : "Paid"} />
                <span className={payment.reversal ? "flex-1 text-muted-foreground line-through" : "flex-1"}>
                  {formatMinor(payment.amountMinor, payment.currency)} · {PAYMENT_METHOD_LABEL[payment.method]}
                  {payment.paidAt ? ` · ${formatDate(payment.paidAt)}` : ""}
                </span>
                <Link to={receiptHref(payment.receipt!.id)} className="font-medium text-primary hover:underline">
                  Receipt #{payment.receipt!.number}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {owing && !paying && <Button onClick={() => setPaying(true)}>Pay {formatMinor(invoice.balanceMinor, invoice.currency)}</Button>}
        {owing && paying && <PayInvoiceForm invoice={invoice} studentId={studentId} />}
      </div>
    </Panel>
  );
};
