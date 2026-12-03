import { CreditCard, Pencil, Trash2 } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useFeeCatalog } from "@/hooks/useFeeCatalog";
import { feeAmountToMinor, formatMinor } from "@/lib/money";
import type { Fee } from "@/types/payment";

interface FeeCatalogTableProps {
  page: number;
  onPage: (page: number) => void;
  onEdit: (fee: Fee) => void;
  onRemove: (fee: Fee) => void;
}

export const FeeCatalogTable = ({ page, onPage, onEdit, onRemove }: FeeCatalogTableProps) => {
  const { data, isLoading, isError } = useFeeCatalog(page);

  if (isLoading) return <Skeleton className="h-60 w-full" />;
  if (isError || !data) return <p className="px-6 pb-6 text-sm text-destructive">Fees could not be loaded. Please try again.</p>;
  if (data.data.length === 0) {
    return <EmptyState icon={CreditCard} title="No fees yet" description="Add the school's fees once; invoices then pick them as lines." />;
  }

  return (
    <div>
      <table className="w-full text-sm">
        <thead className="border-b border-border text-left text-xs text-muted-foreground">
          <tr>
            <th className="px-6 py-3 font-medium">Fee</th>
            <th className="px-3 py-3 font-medium">Level</th>
            <th className="px-3 py-3 font-medium">Term</th>
            <th className="px-3 py-3 text-right font-medium">Amount</th>
            <th className="px-3 py-3 font-medium">Status</th>
            <th className="px-6 py-3" aria-label="Actions" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.data.map((fee) => (
            <tr key={fee.id}>
              <td className="px-6 py-3 font-medium">{fee.name}</td>
              <td className="px-3 py-3 text-muted-foreground">{fee.gradeLevel?.name ?? "All levels"}</td>
              <td className="px-3 py-3 text-muted-foreground">{fee.term?.name ?? "Any term"}</td>
              <td className="px-3 py-3 text-right tabular-nums">{formatMinor(feeAmountToMinor(fee.amount), fee.currency)}</td>
              <td className="px-3 py-3">
                <Badge tone={fee.isActive ? "success" : "neutral"} dot={fee.isActive ? "filled" : "hollow"}>{fee.isActive ? "Offered" : "Retired"}</Badge>
              </td>
              <td className="px-6 py-3 text-right">
                <Button variant="ghost" size="icon" aria-label={`Edit ${fee.name}`} onClick={() => onEdit(fee)}><Pencil /></Button>
                <Button variant="ghost" size="icon" aria-label={`Remove ${fee.name}`} onClick={() => onRemove(fee)}><Trash2 /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-end gap-2 px-6 py-4 text-sm text-muted-foreground">
        <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
        <span className="tabular-nums">Page {data.meta.page} of {Math.max(data.meta.totalPages, 1)}</span>
        <Button variant="secondary" size="sm" disabled={page >= data.meta.totalPages} onClick={() => onPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
};
