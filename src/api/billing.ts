import { apiClient } from "@/api/client";
import type { ApiResponse } from "@/types/api";
import type {
  BillingCheckout,
  BillingOverview,
  IssueInvoiceInput,
  OfferedPlan,
  Plan,
  PlanInput,
  PlatformInvoice,
  SubscriptionInput,
} from "@/types/billing";

/** The signed-in school's own Logoclass bill. */
export const billingApi = {
  overview: () => apiClient.get<ApiResponse<BillingOverview>>("/billing"),
  topUp: (credits: number) => apiClient.post<ApiResponse<PlatformInvoice>>("/billing/top-ups", { credits }),
  pay: (invoiceId: string, callbackUrl: string) =>
    apiClient.post<ApiResponse<BillingCheckout>>(`/billing/invoices/${invoiceId}/pay`, { callbackUrl }),
  verify: (invoiceId: string, checkoutId: string) =>
    apiClient.post<ApiResponse<PlatformInvoice>>(`/billing/invoices/${invoiceId}/verify`, { checkoutId }),
};

const tenantBilling = (tenantId: string): string => `/tenants/${tenantId}/billing`;

/** Super-admin: one school's plan, invoices and suspension. */
export const tenantBillingApi = {
  overview: (tenantId: string) => apiClient.get<ApiResponse<BillingOverview>>(tenantBilling(tenantId)),
  setSubscription: (tenantId: string, input: SubscriptionInput) =>
    apiClient.put<ApiResponse<BillingOverview>>(`${tenantBilling(tenantId)}/subscription`, input),
  issueInvoice: (tenantId: string, input: IssueInvoiceInput) =>
    apiClient.post<ApiResponse<PlatformInvoice>>(`${tenantBilling(tenantId)}/invoices`, input),
  markPaid: (tenantId: string, invoiceId: string, note: string) =>
    apiClient.post<ApiResponse<PlatformInvoice>>(`${tenantBilling(tenantId)}/invoices/${invoiceId}/mark-paid`, { note }),
  voidInvoice: (tenantId: string, invoiceId: string) =>
    apiClient.post<ApiResponse<PlatformInvoice>>(`${tenantBilling(tenantId)}/invoices/${invoiceId}/void`),
  setSuspended: (tenantId: string, suspended: boolean) =>
    apiClient.put<ApiResponse<BillingOverview>>(`${tenantBilling(tenantId)}/suspension`, { suspended }),
};

/** Super-admin: the price list. */
export const plansApi = {
  list: () => apiClient.get<ApiResponse<Plan[]>>("/plans"),
  offered: () => apiClient.get<ApiResponse<OfferedPlan[]>>("/plans/offered"),
  create: (input: PlanInput) => apiClient.post<ApiResponse<Plan>>("/plans", input),
  update: (id: string, input: PlanInput) => apiClient.put<ApiResponse<Plan>>(`/plans/${id}`, input),
};
