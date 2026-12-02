import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";

import { academyLearningApi } from "@/api/academy";
import { ACADEMY_QUERY_KEY } from "@/lib/academy";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { LearnerProgramme } from "@/types/academy";
import type { ApiResponse } from "@/types/api";

export const useMyProgramme = (enrolmentId: string | undefined) =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.programme(enrolmentId ?? ""),
    queryFn: () => academyLearningApi.programme(enrolmentId ?? ""),
    enabled: Boolean(enrolmentId),
    select: (response) => response.data.data,
  });

/** Completing a lesson or checking completion returns the whole programme view, which replaces the cached one. */
export const useProgrammeActions = (enrolmentId: string) => {
  const queryClient = useQueryClient();
  const onSuccess = (response: AxiosResponse<ApiResponse<LearnerProgramme>>, wasCompleted: boolean): void => {
    queryClient.setQueryData(ACADEMY_QUERY_KEY.programme(enrolmentId), response);
    if (!wasCompleted && response.data.data.enrolment.certificate) {
      toast.success("Programme completed", "Your certificate has been issued.");
      void queryClient.invalidateQueries({ queryKey: ACADEMY_QUERY_KEY.MINE });
    }
  };
  const hadCertificate = (): boolean =>
    Boolean(
      queryClient.getQueryData<AxiosResponse<ApiResponse<LearnerProgramme>>>(ACADEMY_QUERY_KEY.programme(enrolmentId))?.data
        .data.enrolment.certificate,
    );
  const completeLesson = useMutation({
    mutationFn: academyLearningApi.completeLesson,
    onSuccess: (response) => onSuccess(response, hadCertificate()),
    onError: toastApiError("Could not mark the lesson complete"),
  });
  const checkCompletion = useMutation({
    mutationFn: () => academyLearningApi.checkCompletion(enrolmentId),
    onSuccess: (response) => {
      onSuccess(response, hadCertificate());
      if (!response.data.data.completion.met) toast.info("Not complete yet", "Keep going: the rule is not met yet.");
    },
    onError: toastApiError("Could not check completion"),
  });
  return { completeLesson, checkCompletion };
};
