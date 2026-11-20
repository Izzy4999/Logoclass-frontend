import { useQuery } from "@tanstack/react-query";

import { announcementsApi } from "@/api/announcements";
import { assignmentsApi } from "@/api/assignments";
import { classesApi } from "@/api/classes";
import { paymentsApi } from "@/api/payments";
import { usersApi } from "@/api/users";
import type { PaginationMeta } from "@/types/api";

const DASHBOARD_STALE_MS = 60_000;
const RECENT_LIMIT = 5;

type PageWithMeta = Promise<{ data: { meta?: PaginationMeta | null } }>;

const useTotal = (key: string, fetchPage: () => PageWithMeta) =>
  useQuery({
    queryKey: [key, "total"],
    queryFn: fetchPage,
    staleTime: DASHBOARD_STALE_MS,
    select: (response) => response.data.meta?.total ?? 0,
  });

/** Real counts and recent records for the admin dashboard. Nothing here is placeholder data. */
export const useAdminDashboard = () => {
  const people = useTotal("users", () => usersApi.list({ page: 1, limit: 1 }));
  const classes = useTotal("classes", () => classesApi.list({ page: 1, limit: 1 }));
  const assignments = useTotal("assignments", () => assignmentsApi.list({ page: 1, limit: 1 }));

  const announcements = useQuery({
    queryKey: ["announcements", { limit: RECENT_LIMIT }],
    queryFn: () => announcementsApi.list({ page: 1, limit: RECENT_LIMIT }),
    staleTime: DASHBOARD_STALE_MS,
    select: (response) => ({ items: response.data.data, total: response.data.meta?.total ?? 0 }),
  });

  const payments = useQuery({
    queryKey: ["payments", { limit: RECENT_LIMIT }],
    queryFn: () => paymentsApi.list({ page: 1, limit: RECENT_LIMIT }),
    staleTime: DASHBOARD_STALE_MS,
    select: (response) => response.data.data,
  });

  return { people, classes, assignments, announcements, payments };
};
