import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { parentAlertsApi } from "@/api/guardians";
import { PARENT_ALERT_QUERY_KEY, PARENT_ALERTS_PAGE_SIZE } from "@/lib/parent-alerts";
import type { ParentAlertStatus } from "@/types/guardian";

export const useParentAlerts = (page: number, status: ParentAlertStatus | "") =>
  useQuery({
    queryKey: PARENT_ALERT_QUERY_KEY.list(page, status),
    queryFn: () => parentAlertsApi.list({ page, limit: PARENT_ALERTS_PAGE_SIZE, status: status || undefined }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });
