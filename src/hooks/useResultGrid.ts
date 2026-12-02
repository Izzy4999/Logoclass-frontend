import { useQuery } from "@tanstack/react-query";

import { resultSheetsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import type { SheetKey } from "@/types/result";

export const useResultGrid = (key: SheetKey | null) =>
  useQuery({
    queryKey: [...RESULTS_QUERY_KEY.GRID, key],
    queryFn: () => resultSheetsApi.grid(key!),
    enabled: key !== null,
    select: (response) => response.data.data,
  });
