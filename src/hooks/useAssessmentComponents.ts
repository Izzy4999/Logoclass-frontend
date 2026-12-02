import { useQuery } from "@tanstack/react-query";

import { assessmentComponentsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";

/** Components in use for a subject (its own, else the school defaults); no subject gives the defaults. */
export const useAssessmentComponents = (subjectId?: string) =>
  useQuery({
    queryKey: [...RESULTS_QUERY_KEY.COMPONENTS, subjectId ?? "school"],
    queryFn: () => assessmentComponentsApi.list(subjectId),
    select: (response) => response.data.data,
  });
