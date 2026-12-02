import { useSearchParams } from "react-router-dom";

import { INVOICE_PAGE_SIZE } from "@/lib/fees";
import type { InvoiceStatus } from "@/types/payment";

const STATUSES: readonly InvoiceStatus[] = ["DRAFT", "ISSUED", "VOID"];
const isStatus = (value: string | null): value is InvoiceStatus => STATUSES.includes(value as InvoiceStatus);

/** Page, status filter and the open invoice live in the URL, so a bursar can share or reload the view. */
export const useInvoicesPage = () => {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const rawStatus = params.get("status");
  const status = isStatus(rawStatus) ? rawStatus : undefined;
  const openId = params.get("invoice");

  const update = (changes: Record<string, string | null>): void =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
      return next;
    });

  return {
    query: { page, limit: INVOICE_PAGE_SIZE, status },
    openId,
    open: (id: string | null) => update({ invoice: id }),
    setPage: (next: number) => update({ page: String(next) }),
    setStatus: (next: InvoiceStatus | null) => update({ status: next, page: null }),
  };
};
