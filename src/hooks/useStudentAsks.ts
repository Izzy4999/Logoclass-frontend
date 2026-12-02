import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { studyPartnerApi } from "@/api/study-partner";
import type { StudentAsksFilter } from "@/types/study-partner";

/** What students asked the study partner, newest first, for teachers. */
export const useStudentAsks = (filter: StudentAsksFilter) =>
  useQuery({
    queryKey: ["student-asks", filter],
    queryFn: async () => (await studyPartnerApi.studentAsks(filter)).data,
    placeholderData: keepPreviousData,
  });
