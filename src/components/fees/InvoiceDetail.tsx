import { useState } from "react";
import { Lock, Send, Trash2, XCircle } from "lucide-react";

import { InvoicePaymentsList } from "@/components/fees/InvoicePaymentsList";
import { InvoiceStatusBadge } from "@/components/fees/InvoiceStatusBadge";
import { InvoiceTotals } from "@/components/fees/InvoiceTotals";
import { ReasonForm } from "@/components/fees/ReasonForm";
import { RecordPaymentForm } from "@/components/fees/RecordPaymentForm";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useFeeGateOverride } from "@/hooks/useFeeGate";
import { useInvoice } from "@/hooks/useInvoices";
import { useInvoiceMutations } from "@/hooks/useInvoiceMutations";
import { usePermissions } from "@/hooks/usePermissions";
import { FEES_ROUTE } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";

type Pending = "void" | "unlock" | null;

interface InvoiceDetailProps {
  invoiceId: string;
  onDeleted: () => void;
}

/** One invoice for the bursar: its lines, what is paid, the receipts, and every action the invoice allows now. */
export const InvoiceDetail = ({ invoiceId, onDeleted }: InvoiceDetailProps) => {
  const { data: invoice, isLoading, isError } = useInvoice(invoiceId);
  const { issue, voidInvoice, removeDraft } = useInvoiceMutations();
  const unlock = useFeeGateOverride();
  const { can } = usePermissions();
  const [pending, setPending] = useState<Pending>(null);

  if (isLoading) return <Skeleton className="h-80 w-full" />;
  if (isError || !invoice) return <p className="text-sm text-destructive">This invoice could not be loaded. Please try again.</p>;

  const owing = invoice.status === "ISSUED" && invoice.balanceMinor > 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold">{invoice.student.firstName} {invoice.student.lastName}</p>
          <p className="text-sm text-muted-foreground">
            {invoice.term?.name ?? "No term"} · {invoice.dueDate ? `Due ${formatDate(invoice.dueDate)}` : "No due date"}
          </p>
        </div>
        <InvoiceStatusBadge invoice={invoice} />
      </div>

      <table className="w-full text-sm">
        <tbody className="divide-y divide-border">
          {invoice.lines.map((line) => (
            <tr key={line.id}>
              <td className="py-2">{line.description}</td>
              <td className="py-2 text-right tabular-nums">{formatMinor(line.amountMinor, invoice.currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <InvoiceTotals invoice={invoice} />
      {invoice.voidReason && <p className="text-sm text-muted-foreground">Voided: {invoice.voidReason}</p>}

      {invoice.status === "DRAFT" && (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={() => removeDraft.mutate(invoice.id, { onSuccess: onDeleted })} disabled={removeDraft.isPending}>
            <Trash2 /> Delete draft
          </Button>
          <Button onClick={() => issue.mutate(invoice.id)} disabled={issue.isPending}>
            <Send /> Issue to student and parents
          </Button>
        </div>
      )}

      {invoice.status !== "DRAFT" && (
        <section>
          <h3 className="mb-2 text-[13px] font-medium text-muted-foreground">Payments</h3>
          <InvoicePaymentsList invoice={invoice} receiptHref={FEES_ROUTE.receipt} />
        </section>
      )}

      {owing && (
        <section className="rounded-lg border border-border p-4">
          <h3 className="mb-3 text-[13px] font-medium">Record a cash or bank payment</h3>
          <RecordPaymentForm invoice={invoice} />
        </section>
      )}

      {invoice.status === "ISSUED" && pending === null && (
        <div className="flex flex-wrap justify-end gap-2">
          {owing && invoice.term && can("OVERRIDE_FEE_GATE") && (
            <Button variant="secondary" size="sm" onClick={() => setPending("unlock")}>
              <Lock /> Let {invoice.student.firstName} open this term's report card
            </Button>
          )}
          {invoice.paidMinor === 0 && (
            <Button variant="ghost" size="sm" onClick={() => setPending("void")}>
              <XCircle /> Void invoice
            </Button>
          )}
        </div>
      )}

      {pending === "void" && (
        <ReasonForm
          label="Why is this invoice being voided?"
          submitLabel="Void invoice"
          danger
          isPending={voidInvoice.isPending}
          onCancel={() => setPending(null)}
          onSubmit={(reason) => voidInvoice.mutate({ id: invoice.id, reason }, { onSuccess: () => setPending(null) })}
        />
      )}
      {pending === "unlock" && invoice.term && (
        <ReasonForm
          label={`Why may ${invoice.student.firstName} see the ${invoice.term.name} report card with ${formatMinor(invoice.balanceMinor, invoice.currency)} unpaid?`}
          submitLabel="Unlock report card"
          isPending={unlock.isPending}
          onCancel={() => setPending(null)}
          onSubmit={(reason) =>
            unlock.mutate(
              { studentId: invoice.student.id, termId: invoice.term!.id, reason },
              { onSuccess: () => setPending(null) },
            )
          }
        />
      )}
    </div>
  );
};
