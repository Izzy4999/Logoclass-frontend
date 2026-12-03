import { Badge } from "@/components/ui/Badge";
import { WITHDRAWAL_STATUS_LABEL, WITHDRAWAL_STATUS_TONE } from "@/lib/wallet";
import type { WithdrawalStatus } from "@/types/wallet";

export const WithdrawalStatusBadge = ({ status }: { status: WithdrawalStatus }) => (
  <Badge tone={WITHDRAWAL_STATUS_TONE[status]} dot={status === "PAID" ? "filled" : status === "REQUESTED" ? "hollow" : undefined}>
    {WITHDRAWAL_STATUS_LABEL[status]}
  </Badge>
);
