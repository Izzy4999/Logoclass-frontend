import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { academySetupApi } from "@/api/academy";
import { ACADEMY_QUERY_KEY } from "@/lib/academy";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { EnrolLearnerInput } from "@/types/academy";

export const useProgrammeEnrolments = (unitId: string) =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.enrolments(unitId),
    queryFn: () => academySetupApi.enrolments(unitId),
    enabled: Boolean(unitId),
    select: (response) => response.data.data,
  });

export const useEnrolLearner = (unitId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: Omit<EnrolLearnerInput, "unitId">) => academySetupApi.enrol({ ...dto, unitId }),
    onSuccess: () => {
      toast.success("Learner enrolled");
      return queryClient.invalidateQueries({ queryKey: ACADEMY_QUERY_KEY.enrolments(unitId) });
    },
    onError: toastApiError("Could not enrol the learner"),
  });
};
