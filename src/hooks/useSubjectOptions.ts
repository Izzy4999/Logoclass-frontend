import { useQuery } from "@tanstack/react-query";

import { subjectsApi } from "@/api/classes";
import { ACADEMIC_QUERY_KEY, OPTION_LIST_LIMIT } from "@/lib/academic";

export const useSubjectOptions = () =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.SUBJECTS, "options"],
    queryFn: () => subjectsApi.list({ limit: OPTION_LIST_LIMIT }),
    select: (response) => response.data.data,
  });
