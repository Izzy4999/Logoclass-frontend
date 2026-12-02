import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { classesApi } from "@/api/classes";
import { ACADEMIC_QUERY_KEY, LIST_PAGE_SIZE } from "@/lib/academic";

export interface ClassFilters {
  page: number;
  gradeLevelId: string;
  unitId: string;
}

export const useClassesPage = ({ page, gradeLevelId, unitId }: ClassFilters) =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.CLASSES, { page, gradeLevelId, unitId }],
    queryFn: () =>
      classesApi.list({
        page,
        limit: LIST_PAGE_SIZE,
        gradeLevelId: gradeLevelId || undefined,
        unitId: unitId || undefined,
      }),
    placeholderData: keepPreviousData,
    select: (response) => ({ items: response.data.data, meta: response.data.meta }),
  });
