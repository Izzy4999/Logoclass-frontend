import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { formatDate, formatNaira } from "@/lib/utils";
import type { Payment } from "@/types/payment";

interface RecentPaymentsPanelProps {
  payments: Payment[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const PAYMENT_DATE_FORMAT = "d MMM";

const PaymentState = ({ status }: { status: Payment["status"] }) => {
  if (status === "PAID") return <StatusSeal state="sealed" label="Paid" size="sm" />;
  if (status === "PENDING") return <StatusSeal state="pending" label="Awaiting payment" size="sm" />;
  return <Badge tone={status === "FAILED" ? "danger" : "neutral"}>{status === "FAILED" ? "Failed" : "Refunded"}</Badge>;
};

export const RecentPaymentsPanel = ({ payments, isLoading, isError }: RecentPaymentsPanelProps) => (
  <Panel className="flex flex-col">
    <PanelHeader
      title="Recent payments"
      description="The last five, newest first"
      action={<Link to="/payments" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">All payments</Link>}
    />
    <div className="mt-3 flex-1 px-5 pb-4 sm:px-6">
      {isLoading && Array.from({ length: 3 }, (_, i) => <RowSkeleton key={i} cols={3} />)}
      {isError && <p className="py-8 text-center text-sm text-muted-foreground">Payments couldn't load. Refresh to try again.</p>}
      {payments && payments.length === 0 && (
        <EmptyState icon={Wallet} title="No payments yet" description="Fee payments made online or recorded by the bursar appear here." className="py-8" />
      )}
      {payments && payments.length > 0 && (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
              <th className="py-2 font-medium">Paid by</th>
              <th className="hidden py-2 font-medium sm:table-cell">Date</th>
              <th className="py-2 text-right font-medium">Amount</th>
              <th className="w-12 py-2 text-right font-medium"><span className="sr-only">Status</span></th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-3">
                  <span className="block font-medium">
                    {payment.user ? `${payment.user.firstName} ${payment.user.lastName}` : payment.reference}
                  </span>
                  {payment.user && <span className="block text-xs text-muted-foreground">{payment.reference}</span>}
                </td>
                <td className="hidden py-3 text-muted-foreground sm:table-cell">
                  {payment.paidAt ? formatDate(payment.paidAt, PAYMENT_DATE_FORMAT) : "Not paid"}
                </td>
                <td className="py-3 text-right font-medium tabular-nums">{formatNaira(payment.amount)}</td>
                <td className="py-3 text-right">
                  <PaymentState status={payment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  </Panel>
);
