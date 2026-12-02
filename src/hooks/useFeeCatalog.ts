import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { feesApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_QUERY_KEY, INVOICE_PAGE_SIZE } from "@/lib/fees";
import { toast } from "@/lib/toast";
import type { FeeInput } from "@/types/payment";

export const useFeeCatalog = (page: number) =>
  useQuery({
    queryKey: [...FEES_QUERY_KEY.CATALOG, page],
    queryFn: () => feesApi.list({ page, limit: INVOICE_PAGE_SIZE }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });

export const useFeeMutations = () => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: FEES_QUERY_KEY.CATALOG });

  const save = useMutation({
    mutationFn: ({ id, input }: { id?: string; input: FeeInput }) => (id ? feesApi.update(id, input) : feesApi.create(input)),
    onSuccess: async (res, { id }) => {
      toast.success(id ? "Fee updated" : "Fee added", `${res.data.data.name} can now go on invoices.`);
      await refresh();
    },
    onError: toastApiError("Could not save the fee"),
  });

  const remove = useMutation({
    mutationFn: (id: string) => feesApi.remove(id),
    onSuccess: async () => {
      toast.success("Fee removed", "Invoices that already use it keep their lines.");
      await refresh();
    },
    onError: toastApiError("Could not remove the fee"),
  });

  return { save, remove };
};
