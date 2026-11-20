import { useQuery } from "@tanstack/react-query";

import { gradeLevelsApi } from "@/api/classes";
import { ACADEMIC_QUERY_KEY, OPTION_LIST_LIMIT } from "@/lib/academic";

/** A school's levels in promotion order; schools have tens at most, so one page holds them all. */
export const useGradeLevels = () =>
  useQuery({
    queryKey: ACADEMIC_QUERY_KEY.GRADE_LEVELS,
    queryFn: () => gradeLevelsApi.list({ limit: OPTION_LIST_LIMIT }),
    select: (response) => [...response.data.data].sort((a, b) => a.order - b.order),
  });
