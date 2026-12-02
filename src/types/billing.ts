import type { FeatureKey } from "@/types/tenant";

export type BillingStatus = "NONE" | "TRIALING" | "ACTIVE" | "PAST_DUE" | "READ_ONLY" | "SUSPENDED";
export type BillingBasis = "PER_SESSION" | "PER_ENROLMENT";
export type PlatformInvoiceKind = "SUBSCRIPTION" | "CREDIT_TOP_UP";
export type PlatformInvoiceStatus = "OPEN" | "PAID" | "VOID";
export type CreditEntryKind = "ALLOWANCE" | "TOP_UP" | "USAGE";

export interface LengthBand {
  maxDays: number | null;
  priceMinor: number;
}

export interface Plan {
  id: string;
  code: string;
  name: string;
  currency: string;
  pricePerStudentMinor: number;
  creditPriceMinor: number;
  includedCredits: number;
  features: FeatureKey[];
  isActive: boolean;
  lengthBands: LengthBand[];
  schools: number;
}

/** A plan as the public sign-up page sees it: active plans only, no school counts. */
export type OfferedPlan = Omit<Plan, "schools" | "isActive">;

export interface PlanInput {
  code: string;
  name: string;
  pricePerStudentMinor: number;
  creditPriceMinor: number;
  includedCredits: number;
  features: FeatureKey[];
  lengthBands: { maxDays?: number; priceMinor: number }[];
  isActive: boolean;
}

export interface BillingState {
  status: BillingStatus;
  trialEndsAt: string | null;
  overdueSince: string | null;
  readOnlyFrom: string | null;
}

export interface EnrolmentLine {
  lengthDays: number;
  learners: number;
  bandMaxDays: number | null;
  unitPriceMinor: number;
  amountMinor: number;
}

export interface PlatformInvoice {
  id: string;
  kind: PlatformInvoiceKind;
  status: PlatformInvoiceStatus;
  description: string;
  quantity: number;
  amountMinor: number;
  currency: string;
  credits: number;
  academicYearId: string | null;
  breakdown: EnrolmentLine[] | null;
  dueAt: string;
  paidAt: string | null;
  paidVia: "PAYSTACK" | "MANUAL" | null;
  voidedAt: string | null;
  createdAt: string;
}

export interface CreditEntry {
  id: string;
  kind: CreditEntryKind;
  meter: string | null;
  delta: number;
  createdAt: string;
}

export interface BillingOverview {
  state: BillingState;
  subscription: {
    basis: BillingBasis;
    trialEndsAt: string | null;
    suspendedAt: string | null;
    plan: {
      id: string;
      code: string;
      name: string;
      currency: string;
      includedCredits: number;
      creditPriceMinor: number;
    };
  } | null;
  invoices: PlatformInvoice[];
  credits: { balance: number; recent: CreditEntry[] };
}

export interface SubscriptionInput {
  planId: string;
  basis: BillingBasis;
  trialDays?: number;
}

export interface IssueInvoiceInput {
  dueAt: string;
  studentCount?: number;
  enrolments?: { lengthDays: number; learners: number }[];
}

export interface BillingCheckout {
  paymentUrl: string;
  reference: string;
}
