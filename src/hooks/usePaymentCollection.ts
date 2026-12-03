import type { AxiosResponse } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { paymentCollectionApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { toast } from "@/lib/toast";
import type { ApiResponse } from "@/types/api";
import type { PaymentCollection, SettlementAccountInput } from "@/types/payment";

export const usePaymentCollection = (tenantId: string) => {
  const queryClient = useQueryClient();
  const key = FEES_QUERY_KEY.collection(tenantId);
  const store = (res: AxiosResponse<ApiResponse<PaymentCollection>>): void => {
    queryClient.setQueryData(key, res);
  };

  const collection = useQuery({
    queryKey: key,
    queryFn: () => paymentCollectionApi.get(tenantId),
    select: (response) => response.data.data,
  });

  // Own keys are switched off for now: every school collects through Logoclass's Bachs account.
  // const saveOwnKeys = useMutation({
  //   mutationFn: (input: OwnKeysInput) => paymentCollectionApi.saveOwnKeys(tenantId, input),
  //   onSuccess: (res) => {
  //     store(res);
  //     toast.success("Keys saved", "Stored encrypted; switch the mode to start using them.");
  //   },
  //   onError: toastApiError("Could not save the keys"),
  // });
  //
  // const setMode = useMutation({
  //   mutationFn: (mode: CollectionMode) => paymentCollectionApi.setMode(tenantId, mode),
  //   onSuccess: (res) => {
  //     store(res);
  //     toast.success("Collection mode changed", COLLECTION_MODE_LABEL[res.data.data.mode]);
  //   },
  //   onError: toastApiError("Could not change the collection mode"),
  // });

  const saveSettlementAccount = useMutation({
    mutationFn: (input: SettlementAccountInput) => paymentCollectionApi.saveSettlementAccount(tenantId, input),
    onSuccess: (res) => {
      store(res);
      toast.success("Payout bank saved", "Bachs checked the account. The school can now take online payments and withdraw.");
    },
    onError: toastApiError("Could not save the payout bank"),
  });

  return { collection, saveSettlementAccount };
};
