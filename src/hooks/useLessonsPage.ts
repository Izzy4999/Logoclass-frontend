import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { lessonsApi } from "@/api/lessons";
import { ACADEMIC_QUERY_KEY, LIST_PAGE_SIZE } from "@/lib/academic";

export const useLessonsPage = (page: number) =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.LESSONS, { page }],
    queryFn: () => lessonsApi.list({ page, limit: LIST_PAGE_SIZE }),
    placeholderData: keepPreviousData,
    select: (response) => ({ items: response.data.data, meta: response.data.meta }),
  });
