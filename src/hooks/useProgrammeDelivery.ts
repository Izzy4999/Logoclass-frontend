import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { academySetupApi } from "@/api/academy";
import { ACADEMY_QUERY_KEY } from "@/lib/academy";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { ProgrammeDeliveryInput } from "@/types/academy";

export const useProgrammeDelivery = (unitId: string) =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.delivery(unitId),
    queryFn: () => academySetupApi.delivery(unitId),
    enabled: Boolean(unitId),
    select: (response) => response.data.data,
  });

export const useSaveProgrammeDelivery = (unitId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: ProgrammeDeliveryInput) => academySetupApi.saveDelivery(unitId, dto),
    onSuccess: () => {
      toast.success("Delivery saved");
      return queryClient.invalidateQueries({ queryKey: ACADEMY_QUERY_KEY.delivery(unitId) });
    },
    onError: toastApiError("Could not save delivery"),
  });
};
