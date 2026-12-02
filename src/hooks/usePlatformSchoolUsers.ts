import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { platformApi } from "@/api/platform";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { PLATFORM_LIST_LIMIT, PLATFORM_QUERY_KEY } from "@/lib/platform";

export const usePlatformSchoolUsers = (tenantId: string, search: string) => {
  const term = useDebouncedValue(search.trim());
  return useQuery({
    queryKey: PLATFORM_QUERY_KEY.schoolUsers(tenantId, term),
    queryFn: () => platformApi.schoolUsers(tenantId, { search: term || undefined, limit: PLATFORM_LIST_LIMIT }),
    select: (res) => ({ rows: res.data.data, total: res.data.meta.total }),
    placeholderData: keepPreviousData,
    enabled: !!tenantId,
  });
};
