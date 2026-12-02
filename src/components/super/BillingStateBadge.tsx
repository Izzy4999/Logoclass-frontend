import { Badge } from "@/components/ui/Badge";
import { BILLING_STATUS_LABELS, BILLING_STATUS_TONES } from "@/lib/platform";
import type { BillingStatus } from "@/types/platform";

export const BillingStateBadge = ({ status }: { status: BillingStatus }) => (
  <Badge tone={BILLING_STATUS_TONES[status]}>{BILLING_STATUS_LABELS[status]}</Badge>
);
