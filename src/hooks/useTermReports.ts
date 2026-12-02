import { useQuery } from "@tanstack/react-query";

import { termReportsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import type { ClassTermKey } from "@/types/result";

export const useTermReports = (key: ClassTermKey | null) =>
  useQuery({
    queryKey: [...RESULTS_QUERY_KEY.TERM_REPORTS, key],
    queryFn: () => termReportsApi.list(key!),
    enabled: key !== null,
    select: (response) => response.data.data,
  });
