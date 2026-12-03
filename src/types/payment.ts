export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type PaymentMethod = "ONLINE" | "CASH" | "BANK_TRANSFER";
export type ManualPaymentMethod = Exclude<PaymentMethod, "ONLINE">;
/** PAYSTACK, FLUTTERWAVE and STRIPE appear only on payments made before the move to Bachs. */
export type PaymentProvider = "BACHS" | "PAYSTACK" | "FLUTTERWAVE" | "STRIPE";
/** Own keys are switched off for now; kept for when they come back. */
export type OwnKeyProvider = "PAYSTACK" | "FLUTTERWAVE";
export type FeeCategory = "SCHOOL_FEES" | "EXAM_FEES" | "UNIFORM" | "BOOK_FEES" | "OTHER";
export type InvoiceStatus = "DRAFT" | "ISSUED" | "VOID";
export type CollectionMode = "PLATFORM" | "OWN_KEYS";

/** A fee in the school's list. `amount` is in major units (naira); invoices use integer minor units. */
export interface Fee {
  id: string;
  name: string;
  description: string | null;
  amount: number;
  currency: string;
  category: FeeCategory;
  gradeLevelId: string | null;
  academicYearId: string | null;
  termId: string | null;
  dueDate: string | null;
  isActive: boolean;
  gradeLevel?: { id: string; name: string } | null;
  academicYear?: { id: string; name: string } | null;
  term?: { id: string; name: string } | null;
}

export interface FeeInput {
  name: string;
  description?: string;
  amount: number;
  category: FeeCategory;
  gradeLevelId?: string;
  academicYearId?: string;
  termId?: string;
  dueDate?: string;
  isActive?: boolean;
}

export interface InvoiceLine {
  id: string;
  feeId: string | null;
  description: string;
  amountMinor: number;
}

export interface InvoicePayment {
  id: string;
  amountMinor: number;
  currency: string;
  method: PaymentMethod;
  provider: PaymentProvider | null;
  status: PaymentStatus;
  reference: string;
  note: string | null;
  paidAt: string | null;
  createdAt: string;
  receipt: { id: string; number: number; issuedAt: string } | null;
  reversal: { id: string; amountMinor: number; reason: string; createdAt: string } | null;
}

/** Every amount is integer minor units (kobo for NGN); the balance is derived on the server. */
export interface Invoice {
  id: string;
  number: number;
  status: InvoiceStatus;
  currency: string;
  dueDate: string | null;
  note: string | null;
  issuedAt: string | null;
  voidedAt: string | null;
  voidReason: string | null;
  createdAt: string;
  student: { id: string; firstName: string; lastName: string };
  term: { id: string; name: string } | null;
  lines: InvoiceLine[];
  totalMinor: number;
  paidMinor: number;
  balanceMinor: number;
  payments: InvoicePayment[];
}

export interface InvoiceLineInput {
  feeId?: string;
  description?: string;
  amountMinor?: number;
}

export interface CreateInvoicesInput {
  studentIds: string[];
  termId?: string;
  dueDate?: string;
  note?: string;
  lines: InvoiceLineInput[];
}

export interface RecordPaymentInput {
  id: string;
  amountMinor: number;
  method: ManualPaymentMethod;
  paidAt?: string;
  note?: string;
}

export interface Receipt {
  id: string;
  number: number;
  amountMinor: number;
  currency: string;
  issuedAt: string;
  school: { name: string; address: string | null };
  student: { id: string; firstName: string; lastName: string };
  invoice: { id: string; number: number };
  payment: {
    id: string;
    method: PaymentMethod;
    provider: PaymentProvider | null;
    reference: string;
    paidAt: string | null;
  };
  reversed: boolean;
}

export interface PaymentListItem {
  id: string;
  invoiceId: string;
  invoiceNumber: number;
  student: { id: string; firstName: string; lastName: string };
  recordedBy: { id: string; firstName: string; lastName: string };
  amountMinor: number;
  currency: string;
  method: PaymentMethod;
  provider: PaymentProvider | null;
  status: PaymentStatus;
  reference: string;
  paidAt: string | null;
  createdAt: string;
  receiptNumber: number | null;
  reversed: boolean;
}

export interface Checkout {
  paymentUrl: string;
  reference: string;
  amountMinor: number;
  currency: string;
}

export interface FeeSettings {
  gateReportCards: boolean;
}

export interface FeeGateOverride {
  id: string;
  studentId: string;
  termId: string;
  reason: string;
  createdAt: string;
  student: { firstName: string; lastName: string };
}

/** A bank from Bachs's list, by the code a payout destination takes. */
export interface Bank {
  name: string;
  code: string;
}

export interface BankAccountLookup {
  bankCode: string;
  accountNumber: string;
}

export interface ResolvedBankAccount {
  accountName: string | null;
}

export interface SchoolCollectionStatus {
  mode: CollectionMode;
  ready: boolean;
  /** Masked: only the account name and last four digits come back. */
  settlementAccount: { businessName: string; accountNumberLast4: string } | null;
}

/** What the super-admin sees: bank details only ever masked. */
export interface PaymentCollection {
  tenantId: string;
  mode: CollectionMode;
  ready: boolean;
  // Own keys are switched off for now, so the API no longer returns them:
  // ownKeys: {
  //   provider: PaymentProvider;
  //   secretKeyLast4: string;
  //   publicKey: string | null;
  //   hasWebhookSecret: boolean;
  // } | null;
  /** The school's bank, registered with Bachs as where its wallet withdrawals are paid. */
  settlementAccount: {
    businessName: string;
    accountNumberLast4: string;
    payoutDestinationId: string;
  } | null;
  platformPercent: string | null;
}

export interface OwnKeysInput {
  provider: OwnKeyProvider;
  secretKey: string;
  publicKey?: string;
  webhookSecret?: string;
}

/** A verify answer: the invoice, and the reference of the payment the Bachs checkout was for. */
export type VerifiedInvoice = Invoice & { reference: string };

export interface SettlementAccountInput {
  businessName: string;
  bankCode: string;
  accountNumber: string;
}

export interface FeeLock {
  termId: string;
  balanceMinor: number;
  currency: string;
}
