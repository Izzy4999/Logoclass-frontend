import { formatDate } from "@/lib/utils";
import type { BillingState } from "@/types/billing";

/** One plain sentence on where the school stands and what happens next. */
export const BillingStateNotice = ({ state }: { state: BillingState }) => {
  const sentence = {
    NONE: "No Logoclass plan has been set for this school yet.",
    TRIALING: state.trialEndsAt ? `Free trial until ${formatDate(state.trialEndsAt)}.` : "Free trial.",
    ACTIVE: "Everything is paid up.",
    PAST_DUE: state.readOnlyFrom
      ? `Payment is overdue. Full access continues until ${formatDate(state.readOnlyFrom)}, then the school becomes read-only.`
      : "Payment is overdue.",
    READ_ONLY: "The school is read-only: staff and pupils can view records but not change them until the overdue invoice is paid.",
    SUSPENDED: "The school is suspended. Contact Logoclass to restore access.",
  }[state.status];
  return <p className="text-sm text-muted-foreground">{sentence}</p>;
};
