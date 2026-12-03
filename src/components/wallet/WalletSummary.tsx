import type { ReactNode } from "react";

import { formatMinor } from "@/lib/money";
import type { Wallet } from "@/types/wallet";

interface WalletSummaryProps {
  wallet: Wallet;
  children?: ReactNode;
}

interface FigureProps {
  label: string;
  amountMinor: number;
  currency: string;
}

const Figure = ({ label, amountMinor, currency }: FigureProps) => (
  <div className="border-l border-border pl-4">
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="mt-0.5 font-mono text-sm tabular-nums">{formatMinor(amountMinor, currency)}</dd>
  </div>
);

/** Available first and largest; the three figures beside it explain how it was reached. */
export const WalletSummary = ({ wallet, children }: WalletSummaryProps) => (
  <div className="grid gap-6 px-5 pb-6 pt-4 sm:grid-cols-[minmax(0,16rem)_1fr] sm:px-6">
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Available to withdraw</p>
      <p className="mt-1 font-display text-4xl font-semibold tabular-nums">{formatMinor(wallet.availableMinor, wallet.currency)}</p>
      {children}
    </div>
    <dl className="grid content-start gap-4 sm:grid-cols-3">
      <Figure label="Earned from online fees" amountMinor={wallet.earnedMinor} currency={wallet.currency} />
      <Figure label="Withdrawals in progress" amountMinor={wallet.pendingWithdrawalMinor} currency={wallet.currency} />
      <Figure label="Paid to your bank" amountMinor={wallet.paidOutMinor} currency={wallet.currency} />
    </dl>
  </div>
);
