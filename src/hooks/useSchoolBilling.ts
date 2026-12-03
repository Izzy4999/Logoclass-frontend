import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { billingApi } from "@/api/billing";
import { toastApiError } from "@/lib/api-error";
import { BILLING_QUERY_KEY, billingCallbackUrl } from "@/lib/billing";
import { toast } from "@/lib/toast";

/** The school's own Logoclass bill: status, invoices, credits; paying opens Bachs's hosted checkout. */
export const useSchoolBilling = () => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: BILLING_QUERY_KEY.MINE });

  const overview = useQuery({
    queryKey: BILLING_QUERY_KEY.MINE,
    queryFn: billingApi.overview,
    select: (response) => response.data.data,
  });

  const pay = useMutation({
    mutationFn: (invoiceId: string) => billingApi.pay(invoiceId, billingCallbackUrl(invoiceId)),
    onSuccess: (res) => window.location.assign(res.data.data.paymentUrl),
    onError: toastApiError("Could not open the payment page"),
  });

  const topUp = useMutation({
    mutationFn: (credits: number) => billingApi.topUp(credits),
    onSuccess: (res) => pay.mutate(res.data.data.id),
    onError: toastApiError("Could not create the top-up"),
  });

  const verify = useMutation({
    mutationFn: ({ invoiceId, checkoutId }: { invoiceId: string; checkoutId: string }) =>
      billingApi.verify(invoiceId, checkoutId),
    onSuccess: async (res) => {
      await refresh();
      if (res.data.data.status === "PAID") toast.success("Payment received", "Thank you. Your account is up to date.");
      else toast.info("Payment not confirmed yet", "Bachs has not confirmed it. Check again in a moment.");
    },
    onError: toastApiError("Could not check the payment"),
  });

  return { overview, pay, topUp, verify };
};
