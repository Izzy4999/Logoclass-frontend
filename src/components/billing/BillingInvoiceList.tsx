import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { INVOICE_STATUS_TONE } from "@/lib/billing";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { PlatformInvoice } from "@/types/billing";

interface BillingInvoiceListProps {
  invoices: PlatformInvoice[];
  /** What a row's owner can do with an open invoice: pay it, or mark it paid and void it. */
  actions: (invoice: PlatformInvoice) => ReactNode;
}

export const BillingInvoiceList = ({ invoices, actions }: BillingInvoiceListProps) => {
  if (invoices.length === 0) {
    return <p className="px-5 py-5 text-sm text-muted-foreground sm:px-6">No invoices yet.</p>;
  }
  return (
    <ul className="divide-y divide-border">
      {invoices.map((invoice) => (
        <li key={invoice.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{invoice.description}</p>
            <p className="text-xs text-muted-foreground">
              {invoice.status === "PAID" && invoice.paidAt
                ? `Paid ${formatDate(invoice.paidAt)}${invoice.paidVia === "MANUAL" ? " by bank transfer" : ""}`
                : `Due ${formatDate(invoice.dueAt)}`}
              {invoice.credits > 0 && ` · ${invoice.credits.toLocaleString()} credits`}
            </p>
          </div>
          <span className="font-mono text-sm tabular-nums">{formatMinor(invoice.amountMinor, invoice.currency)}</span>
          <Badge tone={INVOICE_STATUS_TONE[invoice.status]}>{invoice.status.toLowerCase()}</Badge>
          {invoice.status === "OPEN" && <div className="flex w-full justify-end gap-2 sm:w-auto">{actions(invoice)}</div>}
        </li>
      ))}
    </ul>
  );
};
