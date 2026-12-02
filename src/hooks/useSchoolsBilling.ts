import { useQuery } from "@tanstack/react-query";

import { platformApi } from "@/api/platform";
import { PLATFORM_QUERY_KEY, PLATFORM_STALE_MS } from "@/lib/platform";

export const useSchoolsBilling = () =>
  useQuery({
    queryKey: PLATFORM_QUERY_KEY.SCHOOLS_BILLING,
    queryFn: platformApi.schoolsBilling,
    select: (res) => res.data.data,
    staleTime: PLATFORM_STALE_MS,
  });
