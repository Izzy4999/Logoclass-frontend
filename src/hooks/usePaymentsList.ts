import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { paymentsApi } from "@/api/payments";
import { FEES_QUERY_KEY, INVOICE_PAGE_SIZE } from "@/lib/fees";

export const usePaymentsList = (page: number) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.payments(page),
    queryFn: () => paymentsApi.list({ page, limit: INVOICE_PAGE_SIZE }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });
