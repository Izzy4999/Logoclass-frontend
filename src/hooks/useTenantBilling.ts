import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { tenantBillingApi } from "@/api/billing";
import { toastApiError } from "@/lib/api-error";
import { BILLING_QUERY_KEY } from "@/lib/billing";
import { toast } from "@/lib/toast";
import type { IssueInvoiceInput, SubscriptionInput } from "@/types/billing";

/** Super-admin: one school's plan, invoices, bank-transfer payments and suspension. */
export const useTenantBilling = (tenantId: string) => {
  const queryClient = useQueryClient();
  const key = BILLING_QUERY_KEY.tenant(tenantId);
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: key });

  const overview = useQuery({
    queryKey: key,
    queryFn: () => tenantBillingApi.overview(tenantId),
    select: (response) => response.data.data,
  });

  const setSubscription = useMutation({
    mutationFn: (input: SubscriptionInput) => tenantBillingApi.setSubscription(tenantId, input),
    onSuccess: async () => {
      await refresh();
      await queryClient.invalidateQueries({ queryKey: BILLING_QUERY_KEY.PLANS });
      toast.success("Plan saved");
    },
    onError: toastApiError("Could not save the plan"),
  });

  const issueInvoice = useMutation({
    mutationFn: (input: IssueInvoiceInput) => tenantBillingApi.issueInvoice(tenantId, input),
    onSuccess: async () => {
      await refresh();
      toast.success("Invoice issued");
    },
    onError: toastApiError("Could not issue the invoice"),
  });

  const markPaid = useMutation({
    mutationFn: ({ invoiceId, note }: { invoiceId: string; note: string }) =>
      tenantBillingApi.markPaid(tenantId, invoiceId, note),
    onSuccess: async () => {
      await refresh();
      toast.success("Invoice marked paid");
    },
    onError: toastApiError("Could not mark the invoice paid"),
  });

  const voidInvoice = useMutation({
    mutationFn: (invoiceId: string) => tenantBillingApi.voidInvoice(tenantId, invoiceId),
    onSuccess: async () => {
      await refresh();
      toast.success("Invoice voided");
    },
    onError: toastApiError("Could not void the invoice"),
  });

  const setSuspended = useMutation({
    mutationFn: (suspended: boolean) => tenantBillingApi.setSuspended(tenantId, suspended),
    onSuccess: async (res) => {
      await refresh();
      toast.success(res.data.data.subscription?.suspendedAt ? "School suspended" : "School restored");
    },
    onError: toastApiError("Could not change the suspension"),
  });

  return { overview, setSubscription, issueInvoice, markPaid, voidInvoice, setSuspended };
};
