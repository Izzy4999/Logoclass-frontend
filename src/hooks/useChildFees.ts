import { useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";

export const useChildFees = (studentId: string) =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.fees(studentId),
    queryFn: () => parentPortalApi.fees(studentId),
    select: (response) => response.data.data,
  });
