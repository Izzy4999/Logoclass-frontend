import { SHEET_STATUS_LABEL, SHEET_STATUS_STYLE } from "@/lib/results";
import { cn } from "@/lib/utils";
import type { ResultSheetStatus } from "@/types/result";

interface SheetStatusBadgeProps {
  status: ResultSheetStatus;
}

export const SheetStatusBadge = ({ status }: SheetStatusBadgeProps) => (
  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", SHEET_STATUS_STYLE[status])}>
    {SHEET_STATUS_LABEL[status]}
  </span>
);
