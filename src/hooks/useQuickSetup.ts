import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { quickSetupApi } from "@/api/academic";
import { useSetupTarget } from "@/hooks/useSetupTarget";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { quickSetupPaths } from "@/lib/setup-target";
import type { QuickSetupInput } from "@/types/academic";

const DEFAULTS_STALE_MS = 60 * 60 * 1000;
const ACADEMIC_YEARS_QUERY_ROOT = ["academic-years"] as const;

/** Starting choices for the walkthrough; they change only with a deploy, so they are cached for an hour. */
export const useQuickSetupDefaults = () => {
  const target = useSetupTarget();
  return useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.QUICK_SETUP_DEFAULTS, target.tenantId],
    queryFn: () => quickSetupApi.defaults(quickSetupPaths(target).defaults),
    select: (response) => response.data.data,
    staleTime: DEFAULTS_STALE_MS,
  });
};

export const useRunQuickSetup = () => {
  const target = useSetupTarget();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: QuickSetupInput) =>
      quickSetupApi.run(quickSetupPaths(target).run, input).then((response) => response.data.data),
    onSuccess: () =>
      Promise.all(
        [
          ACADEMIC_QUERY_KEY.TENANT_ME,
          ACADEMIC_QUERY_KEY.GRADE_LEVELS,
          ACADEMIC_QUERY_KEY.CLASSES,
          ACADEMIC_QUERY_KEY.SUBJECTS,
          ACADEMIC_YEARS_QUERY_ROOT,
        ].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
      ),
    onError: toastApiError("Could not set up the school"),
  });
};
