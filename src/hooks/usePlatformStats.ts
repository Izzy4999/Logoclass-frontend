import { useQuery } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";

const PLATFORM_STATS_STALE_MS = 60_000;

export const usePlatformStats = () =>
  useQuery({
    queryKey: ["tenants", "platform-stats"],
    queryFn: () => tenantsApi.platformStats(),
    staleTime: PLATFORM_STATS_STALE_MS,
    select: (response) => response.data.data,
  });
