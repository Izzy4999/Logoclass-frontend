import { FileText } from "lucide-react";

import { InvoiceStatusBadge } from "@/components/fees/InvoiceStatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useInvoices } from "@/hooks/useInvoices";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { InvoiceListParams } from "@/api/payments";

interface InvoicesTableProps {
  query: InvoiceListParams;
  onOpen: (id: string) => void;
  onPage: (page: number) => void;
}

export const InvoicesTable = ({ query, onOpen, onPage }: InvoicesTableProps) => {
  const { data, isLoading, isError } = useInvoices(query);

  if (isLoading) return <Skeleton className="h-72 w-full" />;
  if (isError || !data) return <p className="px-6 pb-6 text-sm text-destructive">Invoices could not be loaded. Please try again.</p>;
  if (data.data.length === 0) {
    return <EmptyState icon={FileText} title="No invoices here" description="Create invoices for a class or for chosen students; they appear here as drafts until issued." />;
  }
  const { page, totalPages, total } = data.meta;

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-border text-left text-xs text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">No.</th>
              <th className="px-3 py-3 font-medium">Student</th>
              <th className="px-3 py-3 font-medium">Term</th>
              <th className="px-3 py-3 text-right font-medium">Total</th>
              <th className="px-3 py-3 text-right font-medium">Balance</th>
              <th className="px-3 py-3 font-medium">Due</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.data.map((invoice) => (
              <tr key={invoice.id} onClick={() => onOpen(invoice.id)} className="cursor-pointer hover:bg-accent/60">
                <td className="px-6 py-3 tabular-nums">
                  <button type="button" className="font-semibold text-primary hover:underline" onClick={() => onOpen(invoice.id)}>
                    #{invoice.number}
                  </button>
                </td>
                <td className="px-3 py-3 font-medium">{invoice.student.firstName} {invoice.student.lastName}</td>
                <td className="px-3 py-3 text-muted-foreground">{invoice.term?.name ?? "No term"}</td>
                <td className="px-3 py-3 text-right tabular-nums">{formatMinor(invoice.totalMinor, invoice.currency)}</td>
                <td className="px-3 py-3 text-right font-semibold tabular-nums">{formatMinor(invoice.balanceMinor, invoice.currency)}</td>
                <td className="px-3 py-3 tabular-nums text-muted-foreground">{invoice.dueDate ? formatDate(invoice.dueDate) : "None"}</td>
                <td className="px-6 py-3"><InvoiceStatusBadge invoice={invoice} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between px-6 py-4 text-sm text-muted-foreground">
        <span className="tabular-nums">{total} invoice{total === 1 ? "" : "s"}</span>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
          <span className="tabular-nums">Page {page} of {Math.max(totalPages, 1)}</span>
          <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</Button>
        </div>
      </div>
    </div>
  );
};
