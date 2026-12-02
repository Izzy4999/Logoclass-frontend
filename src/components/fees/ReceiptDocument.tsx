import { Printer } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { PAYMENT_METHOD_LABEL } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { Receipt } from "@/types/payment";

/** A receipt as issued. It is never edited; a reversal is shown on it, not written over it. */
export const ReceiptDocument = ({ receipt }: { receipt: Receipt }) => (
  <Panel className="mx-auto max-w-xl px-6 py-7 sm:px-8 print:shadow-none">
    <div className="flex items-start gap-4">
      <div className="min-w-0 flex-1">
        <p className="font-display text-xl font-semibold">{receipt.school.name}</p>
        {receipt.school.address && <p className="text-sm text-muted-foreground">{receipt.school.address}</p>}
      </div>
      <StatusSeal state={receipt.reversed ? "pending" : "sealed"} label={receipt.reversed ? "Reversed" : "Paid"} />
    </div>
    <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-border pb-4">
      <h1 className="font-display text-2xl font-semibold">Receipt #{receipt.number}</h1>
      {receipt.reversed && <Badge tone="danger">Reversed</Badge>}
    </div>
    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      <dt className="text-muted-foreground">Received from</dt>
      <dd className="font-medium">{receipt.student.firstName} {receipt.student.lastName}</dd>
      <dt className="text-muted-foreground">For invoice</dt>
      <dd className="tabular-nums">#{receipt.invoice.number}</dd>
      <dt className="text-muted-foreground">Method</dt>
      <dd>{PAYMENT_METHOD_LABEL[receipt.payment.method]}</dd>
      <dt className="text-muted-foreground">Paid on</dt>
      <dd className="tabular-nums">{formatDate(receipt.payment.paidAt ?? receipt.issuedAt)}</dd>
      <dt className="text-muted-foreground">Reference</dt>
      <dd className="break-all text-xs">{receipt.payment.reference}</dd>
    </dl>
    <div className="mt-6 flex items-end justify-between gap-4 border-t border-border pt-4">
      <div>
        <p className="text-xs text-muted-foreground">Amount</p>
        <p className="figure text-3xl tabular-nums">{formatMinor(receipt.amountMinor, receipt.currency)}</p>
      </div>
      <Button variant="secondary" size="sm" onClick={() => window.print()} className="print:hidden">
        <Printer /> Print
      </Button>
    </div>
  </Panel>
);
