import { useQuery } from "@tanstack/react-query";

import { termReportsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";

export const useMyReportCards = () =>
  useQuery({
    queryKey: RESULTS_QUERY_KEY.MY_REPORTS,
    queryFn: () => termReportsApi.mine(),
    select: (response) => response.data.data,
  });
