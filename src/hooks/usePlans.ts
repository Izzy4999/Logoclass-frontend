import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { plansApi } from "@/api/billing";
import { toastApiError } from "@/lib/api-error";
import { BILLING_QUERY_KEY } from "@/lib/billing";
import { toast } from "@/lib/toast";
import type { PlanInput } from "@/types/billing";

/** Super-admin: the Logoclass price list. */
export const usePlans = () => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: BILLING_QUERY_KEY.PLANS });

  const plans = useQuery({
    queryKey: BILLING_QUERY_KEY.PLANS,
    queryFn: plansApi.list,
    select: (response) => response.data.data,
  });

  const savePlan = useMutation({
    mutationFn: ({ id, input }: { id?: string; input: PlanInput }) =>
      id ? plansApi.update(id, input) : plansApi.create(input),
    onSuccess: async (_res, { id }) => {
      await refresh();
      toast.success(id ? "Plan saved" : "Plan created");
    },
    onError: toastApiError("Could not save the plan"),
  });

  return { plans, savePlan };
};
