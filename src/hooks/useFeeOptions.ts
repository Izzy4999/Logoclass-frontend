import { useQuery } from "@tanstack/react-query";

import { feesApi } from "@/api/payments";
import { OPTION_LIST_LIMIT } from "@/lib/academic";
import { FEES_QUERY_KEY } from "@/lib/fees";

export const useFeeOptions = () =>
  useQuery({
    queryKey: [...FEES_QUERY_KEY.CATALOG, "options"],
    queryFn: () => feesApi.list({ limit: OPTION_LIST_LIMIT }),
    select: (response) => response.data.data.filter((fee) => fee.isActive),
  });
