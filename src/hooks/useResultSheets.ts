import { useQuery } from "@tanstack/react-query";

import { resultSheetsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import type { ClassTermKey } from "@/types/result";

export const useResultSheets = (key: ClassTermKey | null, enabled: boolean) =>
  useQuery({
    queryKey: [...RESULTS_QUERY_KEY.SHEETS, key],
    queryFn: () => resultSheetsApi.list(key!),
    enabled: key !== null && enabled,
    select: (response) => response.data.data,
  });
