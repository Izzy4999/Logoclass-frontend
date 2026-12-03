import { useSearchParams } from "react-router-dom";

import { PORTAL_PARAM } from "@/lib/guardians";
import { CHECKOUT_ID_PARAM } from "@/lib/fees";

/** On the parent's fees tab, the URL carries an open receipt, or the checkout Bachs sent the parent back from. */
export const usePortalFeeParams = () => {
  const [params, setParams] = useSearchParams();
  const checkoutId = params.get(CHECKOUT_ID_PARAM);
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
    checkoutId,
    receiptId,
    receiptHref: (id: string): string => {
      const next = new URLSearchParams(params);
      next.set(PORTAL_PARAM.RECEIPT, id);
      return `?${next.toString()}`;
    },
    closeReceipt: () => change((next) => next.delete(PORTAL_PARAM.RECEIPT)),
    clearCheckout: () => change((next) => next.delete(CHECKOUT_ID_PARAM)),
  };
};
