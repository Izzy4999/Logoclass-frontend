import { formatDate, formatRelative } from "@/lib/utils";
import type { BillingState } from "@/types/platform";

/** One line explaining a school's billing state in the attention queue. */
export const billingStateLine = (state: BillingState): string => {
  switch (state.status) {
    case "PAST_DUE":
      return `Overdue since ${formatDate(state.overdueSince!)}. Read-only from ${formatDate(state.readOnlyFrom!)}`;
    case "READ_ONLY":
      return `Read-only since ${formatDate(state.readOnlyFrom!)}. Overdue since ${formatDate(state.overdueSince!)}`;
    case "SUSPENDED":
      return "Suspended for billing";
    case "TRIALING":
      return `Trial ends ${formatRelative(state.trialEndsAt!)}`;
    default:
      return "";
  }
};
