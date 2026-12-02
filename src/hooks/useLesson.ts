import { useQuery } from "@tanstack/react-query";

import { lessonsApi } from "@/api/lessons";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";

export const useLesson = (id: string | undefined) =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.LESSONS, id],
    queryFn: () => lessonsApi.getById(id ?? ""),
    enabled: Boolean(id),
    select: (response) => response.data.data,
  });
