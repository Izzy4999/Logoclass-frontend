import { assessmentComponentsApi } from "@/api/results";
import { useCrudMutations } from "@/hooks/useCrudMutations";
import { RESULTS_QUERY_KEY } from "@/lib/results";

export const useAssessmentComponentMutations = () =>
  useCrudMutations(assessmentComponentsApi, RESULTS_QUERY_KEY.COMPONENTS, "Component");
