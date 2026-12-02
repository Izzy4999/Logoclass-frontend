import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { notificationsApi } from "@/api/notifications";
import { useAuthStore } from "@/stores/authStore";
import { useUiStore } from "@/stores/uiStore";

/** Seeds the unread badge once from the API; the socket keeps it current afterwards. */
export const useUnreadNotificationsSeed = (userId: string | undefined): void => {
  const setUnreadNotifications = useUiStore((s) => s.setUnreadNotifications);
  // Notifications are school-scoped: platform staff and parents have no school to ask about.
  const hasSchool = useAuthStore((s) => Boolean(s.user?.tenant));
  const { data: total } = useQuery({
    queryKey: ["notifications", "unread-seed", userId],
    queryFn: () => notificationsApi.list({ page: 1, limit: 1 }),
    enabled: Boolean(userId) && hasSchool,
    select: (response) => response.data.meta?.total ?? 0,
  });

  useEffect(() => {
    if (total !== undefined) setUnreadNotifications(total);
  }, [total, setUnreadNotifications]);
};
