import type { AxiosError } from "axios";

import { formatMinor } from "@/lib/money";
import { toast, useToastStore } from "@/lib/toast";
import type { InstitutionType } from "@/types/academic";
import type { ApiError } from "@/types/api";
import type {
  BillingBasis,
  BillingStatus,
  CreditEntryKind,
  OfferedPlan,
  PlatformInvoiceStatus,
} from "@/types/billing";

export const BILLING_ROUTE = "/billing";
export const PLANS_ROUTE = "/super/plans";

/** Query string on the return trip from Bachs: our invoice, and the checkout_id Bachs appends. */
export const BILLING_RETURN_PARAM = { INVOICE: "invoice", CHECKOUT_ID: "checkout_id" } as const;

export const BILLING_QUERY_KEY = {
  MINE: ["billing"] as const,
  tenant: (tenantId: string) => ["billing", "tenant", tenantId] as const,
  PLANS: ["plans"] as const,
  OFFERED_PLANS: ["plans", "offered"] as const,
};

/** Headline price for the sign-up plan cards: academies pay per enrolment from the cheapest length band. */
export const planPriceLabel = (plan: OfferedPlan, type: InstitutionType): string => {
  if (type !== "ACADEMY") return `${formatMinor(plan.pricePerStudentMinor, plan.currency)} per student / session`;
  const cheapest = Math.min(...plan.lengthBands.map((band) => band.priceMinor));
  return `From ${formatMinor(cheapest, plan.currency)} per learner / programme`;
};

type Tone = "neutral" | "ink" | "success" | "warning" | "danger";

export const BILLING_STATUS_VIEW: Record<BillingStatus, { label: string; tone: Tone }> = {
  NONE: { label: "No plan", tone: "neutral" },
  TRIALING: { label: "Trial", tone: "ink" },
  ACTIVE: { label: "Active", tone: "success" },
  PAST_DUE: { label: "Past due", tone: "warning" },
  READ_ONLY: { label: "Read-only", tone: "danger" },
  SUSPENDED: { label: "Suspended", tone: "danger" },
};

export const INVOICE_STATUS_TONE: Record<PlatformInvoiceStatus, Tone> = {
  OPEN: "warning",
  PAID: "success",
  VOID: "neutral",
};

export const BASIS_LABEL: Record<BillingBasis, string> = {
  PER_SESSION: "Per student per session",
  PER_ENROLMENT: "Per learner per enrolment",
};

export const CREDIT_KIND_LABEL: Record<CreditEntryKind, string> = {
  ALLOWANCE: "Plan allowance",
  TOP_UP: "Top-up",
  USAGE: "Used",
};

const BILLING_ERROR = {
  READ_ONLY: "SUBSCRIPTION_READ_ONLY",
  SUSPENDED: "SUBSCRIPTION_SUSPENDED",
} as const;

const BILLING_LOCK_TITLE = "Your school's Logoclass account needs attention";

export const isBillingLockError = (error: AxiosError): boolean => {
  const code = (error.response?.data as ApiError | undefined)?.error;
  return code === BILLING_ERROR.READ_ONLY || code === BILLING_ERROR.SUSPENDED;
};

/** One toast however many refused requests a screen fires at once. */
export const notifyBillingLock = (error: AxiosError): void => {
  const alreadyShown = useToastStore.getState().toasts.some((t) => t.title === BILLING_LOCK_TITLE);
  const message = (error.response?.data as ApiError | undefined)?.message;
  if (!alreadyShown) toast.error(BILLING_LOCK_TITLE, message ?? "Open Billing to see what is due.");
};

/** Where Bachs sends the school back: the billing page, told which invoice to check. */
export const billingCallbackUrl = (invoiceId: string): string =>
  `${window.location.origin}${BILLING_ROUTE}?${new URLSearchParams({ [BILLING_RETURN_PARAM.INVOICE]: invoiceId }).toString()}`;

export const bandLabel = (maxDays: number | null, previousMax: number | null): string =>
  maxDays === null ? `Over ${previousMax ?? 0} days` : `Up to ${maxDays} days`;
