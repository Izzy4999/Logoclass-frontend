import { ShieldCheck, User } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { usePlatformSchoolActivity } from "@/hooks/usePlatformSchoolActivity";
import { formatDateTime } from "@/lib/utils";

interface ActivityItem {
  id: string;
  byPlatform: boolean;
  who: string;
  what: string;
  at: string;
}

const humanise = (code: string): string => code.replace(/^PLATFORM_/, "").toLowerCase().replaceAll("_", " ");

/** The school's own action log merged with changes platform staff made to it (gold mark), newest first. */
export const SchoolActivityTab = ({ tenantId }: { tenantId: string }) => {
  const activity = usePlatformSchoolActivity(tenantId);
  if (activity.isError) return <QueryErrorPanel title="We could not load activity." error={activity.error} onRetry={() => activity.refetch()} />;
  if (activity.isPending) return <>{Array.from({ length: 5 }, (_, i) => <RowSkeleton key={i} cols={3} />)}</>;

  const items: ActivityItem[] = [
    ...activity.data.school.map((entry) => ({
      id: entry.id,
      byPlatform: false,
      who: `${entry.actor.firstName} ${entry.actor.lastName}`,
      what: `${humanise(entry.action)} ${entry.entity.toLowerCase()}`,
      at: entry.createdAt,
    })),
    ...activity.data.platform.map((entry) => ({
      id: entry.id,
      byPlatform: true,
      who: entry.actor ? `${entry.actor.firstName} ${entry.actor.lastName} (Logoclass)` : "Logoclass",
      what: humanise(entry.action),
      at: entry.createdAt,
    })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  if (items.length === 0) return <EmptyState title="No activity yet" description="Changes in this school and by Logoclass staff appear here." />;

  return (
    <ul className="divide-y divide-border">
      {items.map((item) => (
        <li key={item.id} className="grid grid-cols-[28px_1fr] gap-x-3 py-2.5 text-sm sm:grid-cols-[28px_1fr_auto]">
          <span className={item.byPlatform ? "grid h-7 w-7 place-items-center rounded-full bg-foil/20 text-foil" : "grid h-7 w-7 place-items-center rounded-full bg-muted text-muted-foreground"}>
            {item.byPlatform ? <ShieldCheck className="h-3.5 w-3.5" aria-label="Logoclass staff" /> : <User className="h-3.5 w-3.5" aria-hidden="true" />}
          </span>
          <span><span className="font-medium">{item.who}</span> {item.what}</span>
          <time className="col-start-2 text-xs text-muted-foreground sm:col-start-3" dateTime={item.at}>{formatDateTime(item.at)}</time>
        </li>
      ))}
    </ul>
  );
};
