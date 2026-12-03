import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { walletApi } from "@/api/wallet";
import { toastApiError } from "@/lib/api-error";
import { formatMinor } from "@/lib/money";
import { toast } from "@/lib/toast";
import { WALLET_QUERY_KEY, WITHDRAWAL_PAGE_SIZE } from "@/lib/wallet";

/** The school's wallet, its withdrawal history, and asking for a withdrawal. */
export const useWallet = (page: number) => {
  const queryClient = useQueryClient();

  const wallet = useQuery({
    queryKey: WALLET_QUERY_KEY.MINE,
    queryFn: walletApi.get,
    select: (response) => response.data.data,
  });

  const withdrawals = useQuery({
    queryKey: WALLET_QUERY_KEY.withdrawals(page),
    queryFn: () => walletApi.withdrawals({ page, limit: WITHDRAWAL_PAGE_SIZE }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });

  const requestWithdrawal = useMutation({
    mutationFn: (amountMinor: number) => walletApi.requestWithdrawal(amountMinor),
    onSuccess: async (res) => {
      // WALLET_QUERY_KEY.MINE is a prefix of the withdrawal lists, so this refreshes both.
      await queryClient.invalidateQueries({ queryKey: WALLET_QUERY_KEY.MINE });
      const { amountMinor, currency } = res.data.data;
      toast.success("Withdrawal requested", `${formatMinor(amountMinor, currency)} is reserved. Logoclass will approve and send it to your bank.`);
    },
    onError: toastApiError("Could not request the withdrawal"),
  });

  return { wallet, withdrawals, requestWithdrawal };
};
