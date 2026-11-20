import { useQuery } from "@tanstack/react-query";

import { academicSetupApi } from "@/api/academic";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";

export const useInstitutionTemplates = () =>
  useQuery({
    queryKey: ACADEMIC_QUERY_KEY.TEMPLATES,
    queryFn: () => academicSetupApi.listTemplates(),
    staleTime: Infinity,
    select: (response) => response.data.data,
  });
