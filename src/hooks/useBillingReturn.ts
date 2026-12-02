import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import type { UseMutationResult } from "@tanstack/react-query";

import { BILLING_RETURN_PARAM } from "@/lib/billing";

type Verify = UseMutationResult<unknown, unknown, { invoiceId: string; reference: string }>;

/** Back from Paystack: checks the payment once, then clears the query string so a reload does not ask again. */
export const useBillingReturn = (verify: Verify): void => {
  const [params, setParams] = useSearchParams();
  const checked = useRef(false);
  const invoiceId = params.get(BILLING_RETURN_PARAM.INVOICE);
  const reference = params.get(BILLING_RETURN_PARAM.REFERENCE);

  useEffect(() => {
    if (checked.current || !invoiceId || !reference) return;
    checked.current = true;
    verify.mutate({ invoiceId, reference });
    setParams({}, { replace: true });
  }, [invoiceId, reference, verify, setParams]);
};
