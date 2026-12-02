import { useMutation, useQueryClient } from "@tanstack/react-query";

import { academySetupApi } from "@/api/academy";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { UnlockRuleInput } from "@/types/academy";

export const useSetUnlockRule = (nodeId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: UnlockRuleInput) => academySetupApi.setUnlockRule(nodeId, dto),
    onSuccess: () => {
      toast.success("Unlock rule saved");
      return queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.CURRICULUM });
    },
    onError: toastApiError("Could not save the unlock rule"),
  });
};
