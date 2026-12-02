import { useQuery } from "@tanstack/react-query";

import { platformApi } from "@/api/platform";
import { PLATFORM_LIST_LIMIT, PLATFORM_QUERY_KEY } from "@/lib/platform";

/** The school's own action log and the changes platform staff made to it, fetched side by side. */
export const usePlatformSchoolActivity = (tenantId: string) =>
  useQuery({
    queryKey: PLATFORM_QUERY_KEY.schoolActivity(tenantId),
    queryFn: async () => {
      const [school, platform] = await Promise.all([
        platformApi.schoolActivity(tenantId, { limit: PLATFORM_LIST_LIMIT }),
        platformApi.changes({ tenantId, limit: PLATFORM_LIST_LIMIT }),
      ]);
      return { school: school.data.data, platform: platform.data.data };
    },
    enabled: !!tenantId,
  });
