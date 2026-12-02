import { LINK_STATUS_LABEL, LINK_STATUS_STYLE } from "@/lib/guardians";
import { cn } from "@/lib/utils";
import type { GuardianLinkStatus } from "@/types/guardian";

interface GuardianStatusBadgeProps {
  status: GuardianLinkStatus;
}

export const GuardianStatusBadge = ({ status }: GuardianStatusBadgeProps) => (
  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", LINK_STATUS_STYLE[status])}>
    {LINK_STATUS_LABEL[status]}
  </span>
);
