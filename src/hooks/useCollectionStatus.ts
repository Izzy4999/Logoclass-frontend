import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { paymentsApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { toast } from "@/lib/toast";
import type { SettlementAccountInput } from "@/types/payment";

export const useCollectionStatus = () =>
  useQuery({
    queryKey: FEES_QUERY_KEY.COLLECTION_STATUS,
    queryFn: () => paymentsApi.collectionStatus(),
    select: (response) => response.data.data,
  });

/** The school saves the bank its wallet withdrawals are paid to. */
export const useSaveSettlementAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SettlementAccountInput) => paymentsApi.saveSettlementAccount(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: FEES_QUERY_KEY.COLLECTION_STATUS });
      toast.success("Bank account saved");
    },
    onError: toastApiError("Couldn't save the bank account"),
  });
};
