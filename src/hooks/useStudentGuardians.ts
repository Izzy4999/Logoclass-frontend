import { useQuery } from "@tanstack/react-query";

import { guardiansApi } from "@/api/guardians";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";

export const useStudentGuardians = (studentId: string) =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.forStudent(studentId),
    queryFn: () => guardiansApi.list(studentId),
    select: (response) => response.data.data,
  });
