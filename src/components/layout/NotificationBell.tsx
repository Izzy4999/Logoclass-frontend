import { useState } from "react";
import { Link } from "react-router-dom";
import * as Popover from "@radix-ui/react-popover";
import { ArrowRight, Bell } from "lucide-react";

import { NotificationRow } from "@/components/notifications/NotificationRow";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLatestNotifications } from "@/hooks/useLatestNotifications";
import { NAV_COUNT_CAP } from "@/lib/navigation";
import { NOTIFICATION_PREVIEW_LIMIT, NOTIFICATIONS_PATH } from "@/lib/notifications";
import { useUiStore } from "@/stores/uiStore";

const SKELETON_ROWS = 3;

interface NotificationBellProps {
  triggerClassName: string;
}

export const NotificationBell = ({ triggerClassName }: NotificationBellProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const unread = useUiStore((s) => s.unreadNotifications);
  const { data: notifications = [], isLoading, isError, refetch } = useLatestNotifications(isOpen);
  const badge = unread > NAV_COUNT_CAP ? `${NAV_COUNT_CAP}+` : unread;

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger aria-label={`Notifications, ${unread} unread`} className={triggerClassName}>
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 min-w-[18px] rounded-full bg-destructive px-1 text-center text-[10px] font-semibold leading-[18px] tabular-nums text-destructive-foreground">
            {badge}
          </span>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          collisionPadding={16}
          className="z-50 w-[min(22rem,calc(100vw-2rem))] origin-[var(--radix-popover-content-transform-origin)] overflow-hidden rounded-panel bg-card text-card-foreground shadow-panel data-[state=open]:animate-popover-in"
        >
          <div className="flex items-baseline justify-between border-b px-4 py-3">
            <h2 className="font-display text-sm font-semibold">Notifications</h2>
            {unread > 0 && <span className="text-xs text-muted-foreground">{unread} unread</span>}
          </div>

          <div className="max-h-[26rem] divide-y overflow-y-auto">
            {isLoading &&
              Array.from({ length: SKELETON_ROWS }, (_, i) => (
                <div key={i} className="space-y-2 p-4">
                  <Skeleton className="h-3.5 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))}

            {isError && (
              <div className="p-6 text-center text-sm text-muted-foreground">
                <p>Couldn't load notifications.</p>
                <button type="button" onClick={() => void refetch()} className="mt-2 text-xs font-medium text-primary hover:underline">
                  Try again
                </button>
              </div>
            )}

            {!isLoading && !isError && notifications.length === 0 && (
              <p className="p-6 text-center text-sm text-muted-foreground">You're all caught up.</p>
            )}

            {notifications.slice(0, NOTIFICATION_PREVIEW_LIMIT).map((notification) => (
              <NotificationRow key={notification.id} notification={notification} className="px-4 py-3" />
            ))}
          </div>

          <Popover.Close asChild>
            <Link
              to={NOTIFICATIONS_PATH}
              className="group flex items-center justify-center gap-1.5 border-t px-4 py-3 text-sm font-medium text-primary hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
            >
              See all
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Popover.Close>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
