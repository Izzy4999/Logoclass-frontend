import { useQuery } from "@tanstack/react-query";

import { analyticsApi } from "@/api/analytics";

const SCHOOL_ANALYTICS_STALE_MS = 60_000;

export const useSchoolAnalytics = () =>
  useQuery({
    queryKey: ["analytics", "school"],
    queryFn: () => analyticsApi.school(),
    staleTime: SCHOOL_ANALYTICS_STALE_MS,
    select: (response) => response.data.data,
  });
