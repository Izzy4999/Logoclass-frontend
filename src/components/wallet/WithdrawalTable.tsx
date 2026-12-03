import type { ReactNode } from "react";

import { WithdrawalStatusBadge } from "@/components/wallet/WithdrawalStatusBadge";
import { Button } from "@/components/ui/Button";
import { formatMinor } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import type { PaginatedResponse } from "@/types/api";
import type { Withdrawal } from "@/types/wallet";

interface WithdrawalTableProps {
  result: PaginatedResponse<Withdrawal>;
  page: number;
  onPage: (page: number) => void;
  /** The super-admin queue spans schools; a school's own list does not. */
  showSchool?: boolean;
  actions?: (withdrawal: Withdrawal) => ReactNode;
}

const noteOf = (w: Withdrawal): string | null => w.rejectReason ?? w.failureReason;

/** Newest first; the note under a status says why a request was rejected or failed. */
export const WithdrawalTable = ({ result, page, onPage, showSchool, actions }: WithdrawalTableProps) => (
  <>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-border text-left text-xs text-muted-foreground">
          <tr>
            <th className="px-6 py-3 font-medium">Requested</th>
            {showSchool && <th className="px-3 py-3 font-medium">School</th>}
            <th className="px-3 py-3 text-right font-medium">Amount</th>
            <th className="px-3 py-3 font-medium">By</th>
            <th className="px-3 py-3 font-medium">Status</th>
            {actions && <th className="px-6 py-3 text-right font-medium"><span className="sr-only">Actions</span></th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {result.data.map((w) => (
            <tr key={w.id} className="align-top">
              <td className="px-6 py-3 tabular-nums text-muted-foreground">{formatDate(w.createdAt)}</td>
              {showSchool && <td className="px-3 py-3 font-medium">{w.school.name}</td>}
              <td className="px-3 py-3 text-right font-mono tabular-nums">{formatMinor(w.amountMinor, w.currency)}</td>
              <td className="px-3 py-3">{w.requestedBy.firstName} {w.requestedBy.lastName}</td>
              <td className="px-3 py-3">
                <WithdrawalStatusBadge status={w.status} />
                {w.paidAt && <p className="mt-1 text-xs text-muted-foreground">Paid {formatDate(w.paidAt)}</p>}
                {noteOf(w) && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{noteOf(w)}</p>}
              </td>
              {actions && <td className="px-6 py-3 text-right">{actions(w)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="flex items-center justify-end gap-2 px-6 py-4 text-sm text-muted-foreground">
      <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
      <span className="tabular-nums">Page {result.meta.page} of {Math.max(result.meta.totalPages, 1)}</span>
      <Button variant="secondary" size="sm" disabled={page >= result.meta.totalPages} onClick={() => onPage(page + 1)}>Next</Button>
    </div>
  </>
);
