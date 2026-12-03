import { useState } from "react";
import { Wallet as WalletIcon } from "lucide-react";

import { ReasonForm } from "@/components/fees/ReasonForm";
import EmptyState from "@/components/shared/EmptyState";
import { WithdrawalTable } from "@/components/wallet/WithdrawalTable";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePlatformWithdrawals } from "@/hooks/usePlatformWithdrawals";
import { WITHDRAWAL_FILTERS, WITHDRAWAL_STATUS_LABEL } from "@/lib/wallet";
import type { Withdrawal, WithdrawalStatus } from "@/types/wallet";

const filterLabel = (status: WithdrawalStatus | null): string => (status ? WITHDRAWAL_STATUS_LABEL[status] : "All");

/** Schools asking for their wallet money. Approving pays the school's bank from Logoclass's Bachs balance. */
export const WithdrawalQueue = () => {
  const [status, setStatus] = useState<WithdrawalStatus | null>("REQUESTED");
  const [page, setPage] = useState(1);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const { withdrawals, approve, reject } = usePlatformWithdrawals(status, page);
  const busy = approve.isPending || reject.isPending;

  const choose = (next: WithdrawalStatus | null): void => {
    setStatus(next);
    setPage(1);
  };

  const actions = (w: Withdrawal) => {
    if (w.status !== "REQUESTED") return null;
    if (rejecting === w.id) {
      return (
        <div className="min-w-64 text-left">
          <ReasonForm
            label="Why is this rejected? The school sees this."
            submitLabel="Reject"
            danger
            isPending={reject.isPending}
            onCancel={() => setRejecting(null)}
            onSubmit={(reason) => reject.mutate({ id: w.id, reason }, { onSuccess: () => setRejecting(null) })}
          />
        </div>
      );
    }
    return (
      <span className="inline-flex gap-2">
        <Button size="sm" variant="secondary" disabled={busy} onClick={() => setRejecting(w.id)}>Reject</Button>
        <Button size="sm" disabled={busy} onClick={() => approve.mutate(w.id)}>Approve and pay</Button>
      </span>
    );
  };

  return (
    <Panel>
      <PanelHeader
        title="Withdrawal requests"
        description="Each approval sends a Bachs payout to the school's saved bank account. Check Logoclass's Bachs balance has settled first."
      />
      <div role="radiogroup" aria-label="Filter withdrawals" className="flex flex-wrap gap-2 px-5 pb-4 sm:px-6">
        {WITHDRAWAL_FILTERS.map((option) => (
          <Button
            key={option ?? "all"}
            role="radio"
            aria-checked={status === option}
            size="sm"
            variant={status === option ? "primary" : "secondary"}
            onClick={() => choose(option)}
          >
            {filterLabel(option)}
          </Button>
        ))}
      </div>
      <div className="border-t border-border">
        {withdrawals.isLoading && <Skeleton className="h-40 w-full" />}
        {withdrawals.isError && <p className="p-6 text-sm text-destructive">Withdrawals could not be loaded. Please try again.</p>}
        {withdrawals.data && withdrawals.data.data.length === 0 && (
          <EmptyState icon={WalletIcon} title="Nothing here" description="No withdrawal requests match this filter." />
        )}
        {withdrawals.data && withdrawals.data.data.length > 0 && (
          <WithdrawalTable result={withdrawals.data} page={page} onPage={setPage} showSchool actions={actions} />
        )}
      </div>
    </Panel>
  );
};
