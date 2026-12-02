import { Badge } from "@/components/ui/Badge";
import { AI_STATUS_TEXT } from "@/lib/ai-index";
import type { AiIndexStatus } from "@/types/ai-index";

const TONE = {
  PENDING: "warning",
  READY: "success",
  FAILED: "danger",
  UNSUPPORTED: "neutral",
} as const satisfies Record<AiIndexStatus, string>;

export const AiStatusBadge = ({ status }: { status: AiIndexStatus | null }) =>
  status ? (
    <Badge tone={TONE[status]} dot={status === "READY" ? "filled" : "hollow"}>
      {AI_STATUS_TEXT[status]}
    </Badge>
  ) : (
    <Badge dot="hollow">Not used by AI</Badge>
  );
