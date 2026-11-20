import { useQuery } from "@tanstack/react-query";

import { gradeScaleApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";

export const useGradeScale = () =>
  useQuery({
    queryKey: RESULTS_QUERY_KEY.GRADE_SCALE,
    queryFn: () => gradeScaleApi.list(),
    select: (response) => response.data.data,
  });
