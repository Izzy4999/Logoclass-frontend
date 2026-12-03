import type { ReactNode } from "react";

import { CREDIT_KIND_LABEL } from "@/lib/billing";
import { formatDateTime } from "@/lib/utils";
import type { BillingOverview } from "@/types/billing";

interface CreditsSummaryProps {
  credits: BillingOverview["credits"];
  children?: ReactNode;
}

/** The balance, then the latest movements; usage only ever pauses the metered feature, never the school. */
export const CreditsSummary = ({ credits, children }: CreditsSummaryProps) => (
  <div className="grid gap-6 px-5 pb-6 pt-5 sm:grid-cols-[minmax(0,16rem)_1fr] sm:gap-8 sm:px-6">
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Balance
      </p>
      <p className="mt-1 font-display text-4xl font-semibold tabular-nums">
        {credits.balance.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        AI, recording storage and parent messages use credits.
      </p>
      {children}
    </div>
    <div className="flex min-w-0 flex-col">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Recent activity
      </p>
      {credits.recent.length === 0 ? (
        <div className="mt-2 flex flex-1 items-center justify-center rounded-lg border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
          No credit movements yet. Top-ups and usage will show here.
        </div>
      ) : (
        <ul className="mt-2 space-y-2 text-sm">
          {credits.recent.map((entry) => (
            <li
              key={entry.id}
              className="flex items-baseline justify-between gap-3 border-b border-border/60 pb-2 last:border-0"
            >
              <span>
                {CREDIT_KIND_LABEL[entry.kind]}
                {entry.meter && (
                  <span className="text-muted-foreground">
                    {" "}
                    · {entry.meter.toLowerCase().replace("_", " ")}
                  </span>
                )}
              </span>
              <span className="flex items-baseline gap-3">
                <span className="text-xs text-muted-foreground">
                  {formatDateTime(entry.createdAt)}
                </span>
                <span
                  className={
                    entry.delta > 0 ? "font-mono text-success" : "font-mono"
                  }
                >
                  {entry.delta > 0
                    ? `+${entry.delta.toLocaleString()}`
                    : entry.delta.toLocaleString()}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);
