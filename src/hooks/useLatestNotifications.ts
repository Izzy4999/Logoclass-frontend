import { useQuery } from "@tanstack/react-query";

import { notificationsApi } from "@/api/notifications";
import { NOTIFICATION_PREVIEW_LIMIT } from "@/lib/notifications";
import type { Notification } from "@/types/notification";

/** Newest notifications for the header bell; only fetched while the panel is open. */
export const useLatestNotifications = (isOpen: boolean) =>
  useQuery({
    queryKey: ["notifications", "latest", NOTIFICATION_PREVIEW_LIMIT],
    queryFn: () => notificationsApi.list({ page: 1, limit: NOTIFICATION_PREVIEW_LIMIT }),
    enabled: isOpen,
    select: (response): Notification[] => response.data.data ?? [],
  });
