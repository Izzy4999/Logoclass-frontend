import type { AxiosError } from "axios";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { platformWithdrawalsApi } from "@/api/wallet";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import { WALLET_QUERY_KEY, WITHDRAWAL_PAGE_SIZE } from "@/lib/wallet";
import type { ApiError } from "@/types/api";
import type { WithdrawalStatus } from "@/types/wallet";

/** Super-admin queue of school withdrawal requests: approve sends a Bachs payout, reject records why. */
export const usePlatformWithdrawals = (status: WithdrawalStatus | null, page: number) => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: WALLET_QUERY_KEY.PLATFORM });

  const withdrawals = useQuery({
    queryKey: WALLET_QUERY_KEY.platform(status, page),
    queryFn: () =>
      platformWithdrawalsApi.list({ page, limit: WITHDRAWAL_PAGE_SIZE, ...(status && { status }) }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });

  const approve = useMutation({
    mutationFn: (id: string) => platformWithdrawalsApi.approve(id),
    onSuccess: async () => {
      await refresh();
      toast.success("Payout sent to Bachs", "It shows as paid once Bachs confirms the transfer.");
    },
    // A failed approve goes back to the queue, so the list is refreshed either way.
    onError: async (error: AxiosError<ApiError>) => {
      await refresh();
      toastApiError("Bachs could not send the payout")(error);
    },
  });

  const reject = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => platformWithdrawalsApi.reject(id, reason),
    onSuccess: async () => {
      await refresh();
      toast.success("Withdrawal rejected", "The amount is back in the school's wallet.");
    },
    onError: toastApiError("Could not reject the withdrawal"),
  });

  return { withdrawals, approve, reject };
};
