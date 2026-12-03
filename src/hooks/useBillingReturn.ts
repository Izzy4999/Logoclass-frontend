import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import type { UseMutationResult } from "@tanstack/react-query";

import { BILLING_RETURN_PARAM } from "@/lib/billing";

type Verify = UseMutationResult<unknown, unknown, { invoiceId: string; checkoutId: string }>;

/** Back from Bachs: checks the payment once, then clears the query string so a reload does not ask again. */
export const useBillingReturn = (verify: Verify): void => {
  const [params, setParams] = useSearchParams();
  const checked = useRef(false);
  const invoiceId = params.get(BILLING_RETURN_PARAM.INVOICE);
  const checkoutId = params.get(BILLING_RETURN_PARAM.CHECKOUT_ID);

  useEffect(() => {
    if (checked.current || !invoiceId || !checkoutId) return;
    checked.current = true;
    verify.mutate({ invoiceId, checkoutId });
    setParams({}, { replace: true });
  }, [invoiceId, checkoutId, verify, setParams]);
};
