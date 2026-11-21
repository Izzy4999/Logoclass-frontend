import { Badge } from "@/components/ui/Badge";
import { BILLING_STATUS_VIEW } from "@/lib/billing";
import type { BillingStatus } from "@/types/billing";

export const BillingStatusBadge = ({ status }: { status: BillingStatus }) => {
  const view = BILLING_STATUS_VIEW[status];
  return <Badge tone={view.tone} dot="filled">{view.label}</Badge>;
};
