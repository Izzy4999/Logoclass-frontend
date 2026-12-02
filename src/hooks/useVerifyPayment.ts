import { useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { paymentsApi } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";

/** Asks the server, which asks the provider, whether the payment the payer returned from went through. */
export const useVerifyPayment = (reference: string | null, studentId?: string) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.verify(reference ?? ""),
    queryFn: () =>
      studentId ? parentPortalApi.verifyPayment(studentId, reference!) : paymentsApi.verify(reference!),
    select: (response) => response.data.data,
    enabled: !!reference,
    retry: false,
    staleTime: Infinity,
  });
