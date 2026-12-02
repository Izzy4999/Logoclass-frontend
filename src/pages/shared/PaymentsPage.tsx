import { useState } from "react";
import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePaymentsList } from "@/hooks/usePaymentsList";
import { FEES_ROUTE, PAYMENT_METHOD_LABEL } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { PaymentListItem } from "@/types/payment";

const statusBadge = (payment: PaymentListItem) => {
  if (payment.reversed) return <Badge tone="danger">Reversed</Badge>;
  if (payment.status === "PAID") return <Badge tone="success" dot="filled">Counted</Badge>;
  if (payment.status === "PENDING") return <Badge tone="warning" dot="hollow">Awaiting provider</Badge>;
  return <Badge tone="neutral">Not paid</Badge>;
};

/** Every payment, newest first. Money is recorded and reversed on its invoice; this is the ledger view. */
const PaymentsPage = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = usePaymentsList(page);

  return (
    <div className="space-y-5">
      <PageHeader title="Payments" description="Online, cash and bank payments, with their receipts." className="mb-0" />
      <Panel>
        {isLoading && <Skeleton className="h-72 w-full" />}
        {isError && <p className="p-6 text-sm text-destructive">Payments could not be loaded. Please try again.</p>}
        {data && data.data.length === 0 && (
          <EmptyState icon={Wallet} title="No payments yet" description="Payments appear here as students pay online or the bursar records cash and transfers." />
        )}
        {data && data.data.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left text-xs text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-medium">Student</th>
                    <th className="px-3 py-3 font-medium">Invoice</th>
                    <th className="px-3 py-3 text-right font-medium">Amount</th>
                    <th className="px-3 py-3 font-medium">Method</th>
                    <th className="px-3 py-3 font-medium">Date</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.data.map((payment) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-3 font-medium">{payment.student.firstName} {payment.student.lastName}</td>
                      <td className="px-3 py-3 tabular-nums">
                        <Link to={`${FEES_ROUTE.INVOICES}?invoice=${payment.invoiceId}`} className="text-primary hover:underline">#{payment.invoiceNumber}</Link>
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums">{formatMinor(payment.amountMinor, payment.currency)}</td>
                      <td className="px-3 py-3 text-muted-foreground">{PAYMENT_METHOD_LABEL[payment.method]}</td>
                      <td className="px-3 py-3 tabular-nums text-muted-foreground">{formatDate(payment.paidAt ?? payment.createdAt)}</td>
                      <td className="px-3 py-3">{statusBadge(payment)}</td>
                      <td className="px-6 py-3 tabular-nums">{payment.receiptNumber ? `#${payment.receiptNumber}` : "None"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 text-sm text-muted-foreground">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
              <span className="tabular-nums">Page {data.meta.page} of {Math.max(data.meta.totalPages, 1)}</span>
              <Button variant="secondary" size="sm" disabled={page >= data.meta.totalPages} onClick={() => setPage(page + 1)}>Next</Button>
            </div>
          </>
        )}
      </Panel>
    </div>
  );
};

export default PaymentsPage;
