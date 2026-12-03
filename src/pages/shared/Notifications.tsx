import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { notificationsApi } from "@/api/notifications";
import { NotificationRow } from "@/components/notifications/NotificationRow";
import { toastApiError } from "@/lib/api-error";
import type { Notification } from "@/types/notification";

export default function Notifications() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationsApi.list(),
  });

  const { mutate: markAllRead, isPending: isMarkingAll } = useMutation({
    mutationFn: () => notificationsApi.markAllRead(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    onError: toastApiError("Could not mark notifications as read"),
  });

  const notifications: Notification[] = data?.data?.data ?? [];
  const hasUnread = notifications.some((n) => !n.isRead);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Notifications"
        description="Stay up to date with recent activity"
        action={
          <button
            onClick={() => markAllRead()}
            disabled={!hasUnread || isMarkingAll}
            className="px-3 py-1.5 text-xs border rounded-md hover:bg-muted disabled:opacity-50 disabled:pointer-events-none"
          >
            Mark All Read
          </button>
        }
      />

      {isLoading && <LoadingSpinner />}

      {isError && (
        <EmptyState
          title="Couldn't load notifications"
          description="Something went wrong. Please try again."
          action={
            <button onClick={() => refetch()} className="px-3 py-1.5 text-xs border rounded-md hover:bg-muted">
              Retry
            </button>
          }
        />
      )}

      {!isLoading && !isError && notifications.length === 0 && (
        <EmptyState title="No notifications" description="You're all caught up!" />
      )}

      {!isLoading && notifications.length > 0 && (
        <div className="rounded-md border divide-y">
          {notifications.map((notif) => (
            <NotificationRow key={notif.id} notification={notif} />
          ))}
        </div>
      )}
    </div>
  );
}
