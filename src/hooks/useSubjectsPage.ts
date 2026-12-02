import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { subjectsApi } from "@/api/classes";
import { ACADEMIC_QUERY_KEY, LIST_PAGE_SIZE } from "@/lib/academic";

export interface SubjectFilters {
  page: number;
  gradeLevelId: string;
  unitId: string;
}

export const useSubjectsPage = ({ page, gradeLevelId, unitId }: SubjectFilters) =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.SUBJECTS, { page, gradeLevelId, unitId }],
    queryFn: () =>
      subjectsApi.list({
        page,
        limit: LIST_PAGE_SIZE,
        gradeLevelId: gradeLevelId || undefined,
        unitId: unitId || undefined,
      }),
    placeholderData: keepPreviousData,
    select: (response) => ({ items: response.data.data, meta: response.data.meta }),
  });
