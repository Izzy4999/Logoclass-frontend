import { useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { paymentsApi } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";

/** Asks the server, which asks the provider, whether the payment the payer returned from went through. */
export const useVerifyPayment = (checkoutId: string | null, studentId?: string) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.verify(checkoutId ?? ""),
    queryFn: () =>
      studentId ? parentPortalApi.verifyPayment(studentId, checkoutId!) : paymentsApi.verify(checkoutId!),
    select: (response) => response.data.data,
    enabled: !!checkoutId,
    retry: false,
    staleTime: Infinity,
  });
