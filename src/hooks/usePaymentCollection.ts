import type { AxiosResponse } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { paymentCollectionApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { COLLECTION_MODE_LABEL, FEES_QUERY_KEY } from "@/lib/fees";
import { toast } from "@/lib/toast";
import type { ApiResponse } from "@/types/api";
import type { CollectionMode, OwnKeysInput, PaymentCollection, SettlementAccountInput } from "@/types/payment";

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

  const saveOwnKeys = useMutation({
    mutationFn: (input: OwnKeysInput) => paymentCollectionApi.saveOwnKeys(tenantId, input),
    onSuccess: (res) => {
      store(res);
      toast.success("Keys saved", "Stored encrypted; switch the mode to start using them.");
    },
    onError: toastApiError("Could not save the keys"),
  });

  const saveSettlementAccount = useMutation({
    mutationFn: (input: SettlementAccountInput) => paymentCollectionApi.saveSettlementAccount(tenantId, input),
    onSuccess: (res) => {
      store(res);
      toast.success("Sub-account created", "Fees paid online now settle to this account.");
    },
    onError: toastApiError("Could not create the sub-account"),
  });

  const setMode = useMutation({
    mutationFn: (mode: CollectionMode) => paymentCollectionApi.setMode(tenantId, mode),
    onSuccess: (res) => {
      store(res);
      toast.success("Collection mode changed", COLLECTION_MODE_LABEL[res.data.data.mode]);
    },
    onError: toastApiError("Could not change the collection mode"),
  });

  return { collection, saveOwnKeys, saveSettlementAccount, setMode };
};
