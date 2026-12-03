import { useQuery } from "@tanstack/react-query";

import { paymentCollectionApi, paymentsApi } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { ACCOUNT_NUMBER_PATTERN } from "@/schemas/fees";

const BANKS_STALE_MS = 24 * 60 * 60 * 1000;
const SCHOOL_SCOPE = "school";

/** Bachs's bank list: the school's own route, or the super-admin's when a school is named. */
export const useBanks = (tenantId?: string) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.banks(tenantId ?? SCHOOL_SCOPE),
    queryFn: () => (tenantId ? paymentCollectionApi.banks(tenantId) : paymentsApi.banks()),
    select: (response) => response.data.data,
    staleTime: BANKS_STALE_MS,
  });

/** The name the bank holds for this account, looked up once a bank is chosen and the number is 10 digits. */
export const useResolvedAccountName = (bankCode: string, accountNumber: string, tenantId?: string) => {
  const lookup = { bankCode, accountNumber: accountNumber.trim() };
  return useQuery({
    queryKey: FEES_QUERY_KEY.resolvedAccount(lookup.bankCode, lookup.accountNumber),
    queryFn: () =>
      tenantId ? paymentCollectionApi.resolveBankAccount(tenantId, lookup) : paymentsApi.resolveBankAccount(lookup),
    select: (response) => response.data.data.accountName,
    enabled: Boolean(lookup.bankCode) && ACCOUNT_NUMBER_PATTERN.test(lookup.accountNumber),
    staleTime: Infinity,
    retry: false,
  });
};
