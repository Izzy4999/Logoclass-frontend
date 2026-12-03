import type { CollectionMode, InvoiceStatus, ManualPaymentMethod, PaymentMethod } from "@/types/payment";

export const FEES_ROUTE = {
  CATALOG: "/fees",
  INVOICES: "/invoices",
  MINE: "/my-fees",
  CALLBACK: "/payments/callback",
  receipt: (id: string) => `/receipts/${id}`,
  myReceipt: (id: string) => `/my-fees/receipts/${id}`,
} as const;

export const FEES_QUERY_KEY = {
  CATALOG: ["fees"] as const,
  invoices: (params: object) => ["invoices", params] as const,
  INVOICES: ["invoices"] as const,
  invoice: (id: string) => ["invoice", id] as const,
  MINE: ["invoices", "mine"] as const,
  receipt: (id: string) => ["receipt", id] as const,
  SETTINGS: ["fee-settings"] as const,
  overrides: (termId?: string) => ["fee-gate-overrides", termId ?? "all"] as const,
  COLLECTION_STATUS: ["payments", "collection"] as const,
  banks: (scope: string) => ["banks", scope] as const,
  resolvedAccount: (bankCode: string, accountNumber: string) => ["bank-account", bankCode, accountNumber] as const,
  payments: (page: number) => ["payments", page] as const,
  collection: (tenantId: string) => ["payment-collection", tenantId] as const,
  verify: (checkoutId: string) => ["payment-verify", checkoutId] as const,
};

/** Codes the API answers with that screens explain in their own words. */
export const FEE_ERROR = {
  REPORT_CARD_FEES_OUTSTANDING: "REPORT_CARD_FEES_OUTSTANDING",
  OVERPAYMENT: "OVERPAYMENT",
} as const;

export const INVOICE_STATUS_LABEL: Record<InvoiceStatus, string> = {
  DRAFT: "Draft",
  ISSUED: "Issued",
  VOID: "Void",
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  ONLINE: "Online",
  CASH: "Cash",
  BANK_TRANSFER: "Bank transfer",
};

export const MANUAL_METHODS: readonly ManualPaymentMethod[] = ["CASH", "BANK_TRANSFER"];

export const COLLECTION_MODE_LABEL: Record<CollectionMode, string> = {
  PLATFORM: "Through Logoclass (Bachs)",
  OWN_KEYS: "School's own keys",
};

export const INVOICE_PAGE_SIZE = 20;
export const MAX_STUDENTS_PER_BATCH = 500;
/** Query parameter Bachs adds to the return URL after its hosted checkout. */
export const CHECKOUT_ID_PARAM = "checkout_id";
