import { useQuery } from "@tanstack/react-query";

import { academicYearsApi } from "@/api/classes";
import { useCurrentAcademicYear } from "@/hooks/useCurrentAcademicYear";

export const useCurrentTerms = () => {
  const { currentYear } = useCurrentAcademicYear();
  return useQuery({
    queryKey: ["academic-years", currentYear?.id, "terms"],
    queryFn: () => academicYearsApi.listTerms(currentYear?.id ?? ""),
    enabled: Boolean(currentYear),
    select: (response) => response.data.data,
  });
};
