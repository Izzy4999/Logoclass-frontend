import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type {
  Checkout,
  CreateInvoicesInput,
  Fee,
  FeeGateOverride,
  FeeInput,
  FeeSettings,
  Invoice,
  InvoiceStatus,
  PaymentCollection,
  PaymentListItem,
  PaymentStatus,
  Receipt,
  RecordPaymentInput,
  SchoolCollectionStatus,
  SettlementAccountInput,
  VerifiedInvoice,
  Bank,
  BankAccountLookup,
  ResolvedBankAccount,
} from "@/types/payment";

export interface InvoiceListParams extends PaginationParams {
  studentId?: string;
  termId?: string;
  status?: InvoiceStatus;
}

export const feesApi = {
  list: (params?: PaginationParams & { termId?: string }) =>
    apiClient.get<PaginatedResponse<Fee>>("/fees", { params }),
  create: (input: FeeInput) => apiClient.post<ApiResponse<Fee>>("/fees", input),
  update: (id: string, input: Partial<FeeInput>) => apiClient.patch<ApiResponse<Fee>>(`/fees/${id}`, input),
  remove: (id: string) => apiClient.delete<ApiResponse<{ message: string }>>(`/fees/${id}`),
};

export const invoicesApi = {
  list: (params: InvoiceListParams) => apiClient.get<PaginatedResponse<Invoice>>("/invoices", { params }),
  get: (id: string) => apiClient.get<ApiResponse<Invoice>>(`/invoices/${id}`),
  create: (input: CreateInvoicesInput) => apiClient.post<ApiResponse<Invoice[]>>("/invoices", input),
  issue: (id: string) => apiClient.post<ApiResponse<Invoice>>(`/invoices/${id}/issue`),
  void: (id: string, reason: string) => apiClient.post<ApiResponse<Invoice>>(`/invoices/${id}/void`, { reason }),
  removeDraft: (id: string) => apiClient.delete<ApiResponse<{ id: string }>>(`/invoices/${id}`),
  recordPayment: (id: string, input: RecordPaymentInput) =>
    apiClient.post<ApiResponse<Invoice>>(`/invoices/${id}/payments`, input),
  reversePayment: (paymentId: string, reason: string) =>
    apiClient.post<ApiResponse<Invoice>>(`/payments/${paymentId}/reverse`, { reason }),
  receipt: (id: string) => apiClient.get<ApiResponse<Receipt>>(`/receipts/${id}`),
  mine: () => apiClient.get<ApiResponse<Invoice[]>>("/invoices/mine"),
  myReceipt: (id: string) => apiClient.get<ApiResponse<Receipt>>(`/invoices/mine/receipts/${id}`),
};

export const feeGateApi = {
  settings: () => apiClient.get<ApiResponse<FeeSettings>>("/fee-settings"),
  saveSettings: (input: FeeSettings) => apiClient.put<ApiResponse<FeeSettings>>("/fee-settings", input),
  overrides: (termId?: string) =>
    apiClient.get<ApiResponse<FeeGateOverride[]>>("/fee-gate-overrides", { params: { termId } }),
  override: (input: { studentId: string; termId: string; reason: string }) =>
    apiClient.post<ApiResponse<FeeGateOverride>>("/fee-gate-overrides", input),
  removeOverride: (id: string) => apiClient.delete<ApiResponse<{ id: string }>>(`/fee-gate-overrides/${id}`),
};

export const paymentsApi = {
  collectionStatus: () => apiClient.get<ApiResponse<SchoolCollectionStatus>>("/payments/config"),
  saveSettlementAccount: (input: SettlementAccountInput) =>
    apiClient.put<ApiResponse<SchoolCollectionStatus>>("/payments/config/settlement-account", input),
  banks: () => apiClient.get<ApiResponse<Bank[]>>("/payments/banks"),
  resolveBankAccount: (input: BankAccountLookup) =>
    apiClient.post<ApiResponse<ResolvedBankAccount>>("/payments/banks/resolve", input),
  list: (params?: PaginationParams & { status?: PaymentStatus }) =>
    apiClient.get<PaginatedResponse<PaymentListItem>>("/payments", { params }),
  initiate: (input: { invoiceId: string; callbackUrl: string; amountMinor?: number }) =>
    apiClient.post<ApiResponse<Checkout>>("/payments/initiate", input),
  verify: (checkoutId: string) =>
    apiClient.post<ApiResponse<VerifiedInvoice>>(`/payments/verify/${encodeURIComponent(checkoutId)}`),
};

const collection = (tenantId: string): string => `/tenants/${tenantId}/payment-collection`;

export const paymentCollectionApi = {
  get: (tenantId: string) => apiClient.get<ApiResponse<PaymentCollection>>(collection(tenantId)),
  // Own keys are switched off for now (the routes are commented out on the API too):
  // saveOwnKeys: (tenantId: string, input: OwnKeysInput) =>
  //   apiClient.put<ApiResponse<PaymentCollection>>(`${collection(tenantId)}/own-keys`, input),
  // setMode: (tenantId: string, mode: CollectionMode) =>
  //   apiClient.put<ApiResponse<PaymentCollection>>(`${collection(tenantId)}/mode`, { mode }),
  saveSettlementAccount: (tenantId: string, input: SettlementAccountInput) =>
    apiClient.put<ApiResponse<PaymentCollection>>(`${collection(tenantId)}/settlement-account`, input),
  banks: (tenantId: string) => apiClient.get<ApiResponse<Bank[]>>(`${collection(tenantId)}/banks`),
  resolveBankAccount: (tenantId: string, input: BankAccountLookup) =>
    apiClient.post<ApiResponse<ResolvedBankAccount>>(`${collection(tenantId)}/banks/resolve`, input),
};
