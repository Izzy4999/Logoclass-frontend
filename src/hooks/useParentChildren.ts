import { useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";

export const useParentChildren = () =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.CHILDREN,
    queryFn: () => parentPortalApi.children(),
    select: (response) => response.data.data,
  });
