import { Lock, LockOpen } from "lucide-react";

import { Panel } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { useFeeSettings } from "@/hooks/useFeeGate";

/** The school's choice: whether a term's report card waits until that term's invoices are paid. Off by default. */
export const ReportCardGateToggle = () => {
  const { settings, save } = useFeeSettings();

  if (settings.isLoading) return <Skeleton className="h-20 w-full" />;
  if (settings.isError || !settings.data) {
    return <p className="text-sm text-destructive">The report-card setting could not be loaded.</p>;
  }
  const on = settings.data.gateReportCards;
  const Icon = on ? Lock : LockOpen;

  return (
    <Panel className="flex flex-wrap items-center gap-4 px-5 py-4 sm:px-6">
      <Icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Report cards wait for fees</p>
        <p className="text-sm text-muted-foreground">
          {on
            ? "Students and parents open a term's report card once that term's invoices are paid. Staff always can."
            : "Off: report cards open as soon as they are published, whatever is owed."}
        </p>
      </div>
      <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          role="switch"
          checked={on}
          disabled={save.isPending}
          onChange={(e) => save.mutate(e.target.checked)}
          className="h-4 w-4 accent-[hsl(var(--primary))]"
        />
        {on ? "On" : "Off"}
      </label>
    </Panel>
  );
};
