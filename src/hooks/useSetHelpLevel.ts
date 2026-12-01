import { useMutation } from "@tanstack/react-query";

import { studyPartnerApi } from "@/api/study-partner";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { AiAssessmentKind, AiHelpLevel } from "@/types/study-partner";

/** Sets how much the study partner helps with one assignment, quiz or exam; null uses the school default. */
export const useSetHelpLevel = (kind: AiAssessmentKind, id: string) =>
  useMutation({
    mutationFn: async (helpLevel: AiHelpLevel | null) =>
      (await studyPartnerApi.setHelpLevel(kind, id, helpLevel)).data.data,
    onSuccess: () => toast.success("Study partner help updated"),
    onError: toastApiError("Could not update study partner help"),
  });
