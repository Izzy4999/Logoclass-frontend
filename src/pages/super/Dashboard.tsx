import PageHeader from "@/components/shared/PageHeader";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { AttentionRegister } from "@/components/super/overview/AttentionRegister";
import { MoneyPanel } from "@/components/super/overview/MoneyPanel";
import { UsagePanel } from "@/components/super/overview/UsagePanel";
import { Panel } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePlatformOverview } from "@/hooks/usePlatformOverview";

const OverviewSkeleton = () => (
  <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" aria-busy="true">
    <Panel className="space-y-3 p-6">
      <Skeleton className="h-6 w-1/3" />
      {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10 w-full" />)}
    </Panel>
    <div className="grid gap-5">
      <Panel className="space-y-3 p-6"><Skeleton className="h-6 w-1/4" /><Skeleton className="h-28 w-full" /></Panel>
      <Panel className="space-y-3 p-6"><Skeleton className="h-6 w-1/4" /><Skeleton className="h-24 w-full" /></Panel>
    </div>
  </div>
);

const SuperDashboard = () => {
  const overview = usePlatformOverview();

  return (
    <div>
      <PageHeader title="Overview" description="What needs you today, then money and usage across every school." />
      {overview.isPending ? (
        <OverviewSkeleton />
      ) : overview.isError ? (
        <QueryErrorPanel title="We could not load the overview." error={overview.error} onRetry={() => overview.refetch()} />
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <AttentionRegister attention={overview.data.attention} />
          <div className="grid gap-5">
            <MoneyPanel money={overview.data.money} />
            <UsagePanel usage={overview.data.usage} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperDashboard;
