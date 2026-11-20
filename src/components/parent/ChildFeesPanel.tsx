import { Wallet } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useChildFees } from "@/hooks/useChildFees";
import { CARD } from "@/lib/form-styles";
import { FEE_STATUS_LABEL, FEE_STATUS_STYLE, formatFeeAmount } from "@/lib/guardians";
import { cn, formatDate } from "@/lib/utils";

interface ChildFeesPanelProps {
  studentId: string;
}

export const ChildFeesPanel = ({ studentId }: ChildFeesPanelProps) => {
  const { data: fees, isLoading, isError } = useChildFees(studentId);

  if (isLoading) return <Skeleton className="h-60 w-full" />;
  if (isError) return <p className="text-sm text-destructive">Fees could not be loaded. Please try again.</p>;
  if (!fees || fees.length === 0) {
    return <EmptyState icon={Wallet} title="No fees this year" description="Fees the school assigns for the current year appear here." />;
  }

  const outstanding = fees.filter((f) => f.status !== "PAID").reduce((sum, f) => sum + (f.effectiveAmount ?? 0), 0);
  const currency = fees[0].currency;

  return (
    <div className="space-y-5">
      <section className={`${CARD} flex items-end justify-between gap-4 p-6`}>
        <div>
          <p className="text-sm text-muted-foreground">Outstanding this year</p>
          <p className="text-3xl font-semibold tabular-nums tracking-tight">{formatFeeAmount(outstanding, currency)}</p>
        </div>
        <p className="max-w-xs text-right text-xs text-muted-foreground">Read-only. Pay through the school until online payment opens here.</p>
      </section>
      <section className={`${CARD} overflow-hidden`}>
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Fee</th>
              <th className="px-4 py-3 font-medium">Term</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Due</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fees.map((fee) => (
              <tr key={fee.id}>
                <td className="px-4 py-3 font-medium">{fee.fee.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{fee.fee.term?.name ?? fee.fee.academicYear?.name ?? "Whole year"}</td>
                <td className="px-4 py-3 text-right tabular-nums">{formatFeeAmount(fee.effectiveAmount ?? 0, fee.currency)}</td>
                <td className="px-4 py-3 text-muted-foreground">{fee.dueDate ? formatDate(fee.dueDate) : "No due date"}</td>
                <td className="px-4 py-3">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", FEE_STATUS_STYLE[fee.status])}>
                    {FEE_STATUS_LABEL[fee.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};
