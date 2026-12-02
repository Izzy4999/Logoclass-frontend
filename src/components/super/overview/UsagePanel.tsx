import { Panel, PanelHeader } from "@/components/ui/Panel";
import type { PlatformOverview } from "@/types/platform";

const MONTH_LABEL = new Intl.DateTimeFormat("en-NG", { month: "short", timeZone: "UTC" });
const MIN_BAR_PERCENT = 3;

const Figure = ({ value, label }: { value: number; label: string }) => (
  <div>
    <span className="block font-display text-2xl font-semibold tabular-nums tracking-tight">{value.toLocaleString("en-NG")}</span>
    <span className="text-[12.5px] text-muted-foreground">{label}</span>
  </div>
);

export const UsagePanel = ({ usage }: { usage: PlatformOverview["usage"] }) => {
  const peak = Math.max(1, ...usage.newSchoolsByMonth.map(({ count }) => count));
  return (
    <Panel>
      <PanelHeader title="Usage" description={`Active means signed in within ${usage.windowDays} days`} />
      <div className="px-5 pb-5 sm:px-6">
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
          <Figure value={usage.activeSchools} label={`active schools of ${usage.schools}`} />
          <Figure value={usage.activeUsers} label="active users" />
          <Figure value={usage.aiCreditsUsed} label="AI credits used" />
          <Figure value={usage.newSchoolsByMonth.at(-1)?.count ?? 0} label="new schools this month" />
        </div>
        <figure className="mt-4">
          <div className="grid h-16 grid-cols-7 items-end gap-1.5" role="img" aria-label={`New schools per month: ${usage.newSchoolsByMonth.map(({ month, count }) => `${month} ${count}`).join(", ")}`}>
            {usage.newSchoolsByMonth.map(({ month, count }, index) => (
              <span
                key={month}
                title={`${count}`}
                className={index === usage.newSchoolsByMonth.length - 1 ? "rounded-t bg-primary" : "rounded-t bg-primary/25"}
                style={{ height: `${Math.max((count / peak) * 100, MIN_BAR_PERCENT)}%` }}
              />
            ))}
          </div>
          <figcaption className="mt-1 grid grid-cols-7 gap-1.5 text-center text-[11px] text-muted-foreground">
            {usage.newSchoolsByMonth.map(({ month }) => (
              <span key={month}>{MONTH_LABEL.format(new Date(`${month}-01T00:00:00Z`))}</span>
            ))}
          </figcaption>
        </figure>
      </div>
    </Panel>
  );
};
