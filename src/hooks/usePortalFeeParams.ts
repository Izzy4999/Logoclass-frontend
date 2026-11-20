import { useSearchParams } from "react-router-dom";

import { PORTAL_PARAM } from "@/lib/guardians";
import { PROVIDER_REFERENCE_PARAMS } from "@/lib/fees";

/** On the parent's fees tab, the URL carries an open receipt, or the reference the provider sent the parent back with. */
export const usePortalFeeParams = () => {
  const [params, setParams] = useSearchParams();
  const reference = PROVIDER_REFERENCE_PARAMS.map((key) => params.get(key)).find(Boolean) ?? null;
  const receiptId = params.get(PORTAL_PARAM.RECEIPT);

  const change = (apply: (next: URLSearchParams) => void): void =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        apply(next);
        return next;
      },
      { replace: true },
    );

  return {
    reference,
    receiptId,
    receiptHref: (id: string): string => {
      const next = new URLSearchParams(params);
      next.set(PORTAL_PARAM.RECEIPT, id);
      return `?${next.toString()}`;
    },
    closeReceipt: () => change((next) => next.delete(PORTAL_PARAM.RECEIPT)),
    clearReference: () => change((next) => PROVIDER_REFERENCE_PARAMS.forEach((key) => next.delete(key))),
  };
};
