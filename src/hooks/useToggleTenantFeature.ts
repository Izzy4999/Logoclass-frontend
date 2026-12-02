import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { tenantsApi } from "@/api/tenants";
import { FEATURE_LABELS } from "@/lib/features";
import { toast } from "@/lib/toast";
import type { ApiError } from "@/types/api";
import type { FeatureKey } from "@/types/tenant";

interface ToggleFeatureVariables {
  feature: FeatureKey;
  enabled: boolean;
}

/** Super-admin switch for one school's feature; the tenant query refetches so the panel shows the server's state. */
export const useToggleTenantFeature = (tenantId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ feature, enabled }: ToggleFeatureVariables) =>
      tenantsApi.updateTenantFeature(tenantId, feature, enabled),
    onSuccess: (_response, { feature, enabled }) => {
      toast.success(`${FEATURE_LABELS[feature]} ${enabled ? "switched on" : "switched off"}`);
    },
    onError: (error: AxiosError<ApiError>, { feature }) => {
      toast.error(
        `Could not change ${FEATURE_LABELS[feature]}`,
        error.response?.data?.message ?? "Please try again.",
      );
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["tenants", tenantId] }),
  });
};
