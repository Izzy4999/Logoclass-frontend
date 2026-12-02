import { useQuery } from "@tanstack/react-query";

import { plansApi } from "@/api/billing";
import { BILLING_QUERY_KEY } from "@/lib/billing";

/** Public: the plans a school can pick when it registers. */
export const useOfferedPlans = () =>
  useQuery({
    queryKey: BILLING_QUERY_KEY.OFFERED_PLANS,
    queryFn: plansApi.offered,
    select: (response) => response.data.data,
  });
