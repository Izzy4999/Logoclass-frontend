import { useQuery } from "@tanstack/react-query";

import { academicRecordsApi } from "@/api/academic-records";
import { ACADEMIC_RECORDS_QUERY_KEY } from "@/lib/academic-records";

export const useMyAcademicRecord = () =>
  useQuery({
    queryKey: ACADEMIC_RECORDS_QUERY_KEY.MINE,
    queryFn: () => academicRecordsApi.mine(),
    select: (response) => response.data.data,
  });
