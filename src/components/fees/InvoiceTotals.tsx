import { formatMinor } from "@/lib/money";
import type { Invoice } from "@/types/payment";

/** Total, paid and the balance as the headline figure; a negative balance is the student's credit. */
export const InvoiceTotals = ({ invoice }: { invoice: Invoice }) => {
  const credit = invoice.balanceMinor < 0;
  return (
    <dl className="grid grid-cols-3 gap-4 rounded-lg bg-muted/60 px-4 py-3">
      <div>
        <dt className="text-xs text-muted-foreground">Total</dt>
        <dd className="text-sm font-semibold tabular-nums">{formatMinor(invoice.totalMinor, invoice.currency)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Paid</dt>
        <dd className="text-sm font-semibold tabular-nums">{formatMinor(invoice.paidMinor, invoice.currency)}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">{credit ? "Credit" : "Balance"}</dt>
        <dd className="figure text-2xl tabular-nums">{formatMinor(Math.abs(invoice.balanceMinor), invoice.currency)}</dd>
      </div>
    </dl>
  );
};
