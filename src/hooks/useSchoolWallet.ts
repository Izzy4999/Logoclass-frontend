import { useQuery } from "@tanstack/react-query";

import { platformWithdrawalsApi } from "@/api/wallet";
import { WALLET_QUERY_KEY } from "@/lib/wallet";

/** Super-admin: one school's wallet, read beside its payout bank. */
export const useSchoolWallet = (tenantId: string) =>
  useQuery({
    queryKey: WALLET_QUERY_KEY.school(tenantId),
    queryFn: () => platformWithdrawalsApi.schoolWallet(tenantId),
    select: (response) => response.data.data,
  });
