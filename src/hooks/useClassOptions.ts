import { useQuery } from "@tanstack/react-query";

import { classesApi } from "@/api/classes";
import { ACADEMIC_QUERY_KEY, OPTION_LIST_LIMIT } from "@/lib/academic";

export const useClassOptions = () =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.CLASSES, "options"],
    queryFn: () => classesApi.list({ limit: OPTION_LIST_LIMIT }),
    select: (response) => response.data.data,
  });
