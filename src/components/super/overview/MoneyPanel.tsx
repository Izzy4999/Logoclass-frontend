import { Panel, PanelHeader } from "@/components/ui/Panel";
import { formatMinor } from "@/lib/money";
import { formatRelative } from "@/lib/utils";
import type { PlatformOverview } from "@/types/platform";

const MoneyLine = ({ label, value, note }: { label: string; value: string; note: string }) => (
  <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-t border-border py-3 first:border-t-0">
    <span className="text-sm">{label}</span>
    <span className="font-display text-2xl font-semibold tabular-nums tracking-tight">{value}</span>
    <span className="col-span-2 text-[12.5px] text-muted-foreground">{note}</span>
  </div>
);

export const MoneyPanel = ({ money }: { money: PlatformOverview["money"] }) => {
  const [nextTrial] = money.trialsEnding;
  return (
    <Panel>
      <PanelHeader title="Money" description={`Last ${money.windowDays} days`} />
      <div className="px-5 pb-3 sm:px-6">
        <MoneyLine
          label="Subscription revenue"
          value={formatMinor(money.subscriptionRevenueMinor)}
          note="Paid subscription invoices"
        />
        <MoneyLine
          label="School fees collected"
          value={formatMinor(money.feesCollectedMinor)}
          note={`Platform share at ${money.collectionPercent}%: ${formatMinor(money.platformFeeMinor)}`}
        />
        <MoneyLine
          label="Trials ending in 14 days"
          value={String(money.trialsEnding.length)}
          note={nextTrial ? `${nextTrial.name} ${formatRelative(nextTrial.trialEndsAt)}` : "None"}
        />
      </div>
    </Panel>
  );
};
