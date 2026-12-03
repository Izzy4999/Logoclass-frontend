import { useState } from "react";
import { Wallet as WalletIcon } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { WalletSummary } from "@/components/wallet/WalletSummary";
import { WithdrawalRequestForm } from "@/components/wallet/WithdrawalRequestForm";
import { WithdrawalTable } from "@/components/wallet/WithdrawalTable";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { useWallet } from "@/hooks/useWallet";
import { apiErrorMessage } from "@/lib/api-error";

/** Fees paid online land with Logoclass; the school's share waits here until it asks for it. */
const WalletPage = () => {
  const [page, setPage] = useState(1);
  const { wallet, withdrawals, requestWithdrawal } = useWallet(page);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Wallet"
        description="Your share of fees paid online, after the Logoclass fee. Withdraw it to your school's bank account."
        className="mb-0"
      />

      <Panel>
        {wallet.isLoading && <Skeleton className="h-48 w-full" />}
        {wallet.isError && <p className="p-6 text-sm text-destructive">{apiErrorMessage(wallet.error, "The wallet could not be loaded.")}</p>}
        {wallet.data && (
          <WalletSummary wallet={wallet.data}>
            <WithdrawalRequestForm
              availableMinor={wallet.data.availableMinor}
              isPending={requestWithdrawal.isPending}
              onSubmit={(amountMinor) => requestWithdrawal.mutate(amountMinor)}
            />
            <p className="mt-3 text-xs text-muted-foreground">
              A Logoclass administrator approves each request, then it is paid to the bank account on file.
            </p>
          </WalletSummary>
        )}
      </Panel>

      <Panel>
        <PanelHeader title="Withdrawals" description="Requests and where each one is." />
        {withdrawals.isLoading && <Skeleton className="h-40 w-full" />}
        {withdrawals.isError && <p className="p-6 text-sm text-destructive">Withdrawals could not be loaded. Please try again.</p>}
        {withdrawals.data && withdrawals.data.data.length === 0 && (
          <EmptyState icon={WalletIcon} title="No withdrawals yet" description="Requests you make appear here with their status." />
        )}
        {withdrawals.data && withdrawals.data.data.length > 0 && (
          <WithdrawalTable result={withdrawals.data} page={page} onPage={setPage} />
        )}
      </Panel>
    </div>
  );
};

export default WalletPage;
