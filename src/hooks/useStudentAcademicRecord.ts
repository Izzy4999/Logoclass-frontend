import { useQuery } from "@tanstack/react-query";

import { academicRecordsApi } from "@/api/academic-records";
import { ACADEMIC_RECORDS_QUERY_KEY } from "@/lib/academic-records";

export const useStudentAcademicRecord = (studentId: string | undefined) =>
  useQuery({
    queryKey: ACADEMIC_RECORDS_QUERY_KEY.student(studentId ?? ""),
    queryFn: () => academicRecordsApi.forStudent(studentId ?? ""),
    enabled: Boolean(studentId),
    select: (response) => response.data.data,
  });
