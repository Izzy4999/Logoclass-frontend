import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { invoicesApi, type InvoiceListParams } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";

export const useInvoices = (params: InvoiceListParams) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.invoices(params),
    queryFn: () => invoicesApi.list(params),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });

export const useInvoice = (id: string | null) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.invoice(id ?? ""),
    queryFn: () => invoicesApi.get(id!),
    select: (response) => response.data.data,
    enabled: !!id,
  });

export const useMyInvoices = () =>
  useQuery({
    queryKey: FEES_QUERY_KEY.MINE,
    queryFn: () => invoicesApi.mine(),
    select: (response) => response.data.data,
  });
