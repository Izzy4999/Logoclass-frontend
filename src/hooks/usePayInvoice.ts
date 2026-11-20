import { useMutation } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { paymentsApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_ROUTE } from "@/lib/fees";
import { FEES_PORTAL_TAB, PARENT_PORTAL_PATH, PORTAL_PARAM } from "@/lib/guardians";

interface PayInput {
  invoiceId: string;
  amountMinor?: number;
}

/** A parent comes back to the fees tab of the same child; a student to the payment callback page. */
const callbackUrl = (studentId?: string): string =>
  studentId
    ? `${window.location.origin}${PARENT_PORTAL_PATH}?${new URLSearchParams({ [PORTAL_PARAM.CHILD]: studentId, [PORTAL_PARAM.TAB]: FEES_PORTAL_TAB }).toString()}`
    : `${window.location.origin}${FEES_ROUTE.CALLBACK}`;

/** Opens the provider's hosted page; no card details are ever typed into Logoclass. */
export const usePayInvoice = (studentId?: string) =>
  useMutation({
    mutationFn: ({ invoiceId, amountMinor }: PayInput) =>
      studentId
        ? parentPortalApi.pay(studentId, invoiceId, { callbackUrl: callbackUrl(studentId), amountMinor })
        : paymentsApi.initiate({ invoiceId, callbackUrl: callbackUrl(), amountMinor }),
    onSuccess: (res) => window.location.assign(res.data.data.paymentUrl),
    onError: toastApiError("Could not open the payment page"),
  });
