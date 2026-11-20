import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { SheetStatusBadge } from "@/components/results/SheetStatusBadge";
import { useAuth } from "@/hooks/useAuth";
import { useSheetWorkflow } from "@/hooks/useSheetWorkflow";
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/lib/form-styles";
import { WEIGHTS_WHOLE } from "@/lib/results";
import { cn } from "@/lib/utils";
import type { ResultGrid } from "@/types/result";

interface SheetActionsProps {
  grid: ResultGrid;
}

/** Status of one subject's sheet, with approve and reopen for approvers. */
export const SheetActions = ({ grid }: SheetActionsProps) => {
  const { can } = useAuth();
  const { approve, reopen } = useSheetWorkflow();
  const [confirming, setConfirming] = useState<"approve" | "reopen" | null>(null);
  const sheet = grid.sheet;
  const canApprove = can("APPROVE_RESULTS");
  const weightsReady = Number(grid.weightsTotal) === WEIGHTS_WHOLE;

  const run = (): void => {
    if (!sheet || !confirming) return;
    const action = confirming === "approve" ? approve : reopen;
    action.mutate(sheet.id, { onSettled: () => setConfirming(null) });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold">{grid.subjectName}</h2>
        {sheet ? <SheetStatusBadge status={sheet.status} /> : <SheetStatusBadge status="DRAFT" />}
        <span className={cn("text-xs tabular-nums", weightsReady ? "text-muted-foreground" : "text-amber-700")}>
          Weights {Number(grid.weightsTotal)}%{weightsReady ? "" : ` of ${WEIGHTS_WHOLE}`}
        </span>
      </div>
      {canApprove && sheet?.status === "DRAFT" && (
        <button type="button" className={PRIMARY_BUTTON} onClick={() => setConfirming("approve")}>
          <CheckCircle2 className="h-4 w-4" /> Approve sheet
        </button>
      )}
      {canApprove && sheet?.status === "APPROVED" && (
        <button type="button" className={SECONDARY_BUTTON} onClick={() => setConfirming("reopen")}>
          <RotateCcw className="h-4 w-4" /> Reopen for changes
        </button>
      )}
      <ConfirmDialog
        open={confirming !== null}
        onClose={() => setConfirming(null)}
        onConfirm={run}
        loading={approve.isPending || reopen.isPending}
        variant="warning"
        title={confirming === "approve" ? "Approve this sheet" : "Reopen this sheet"}
        confirmLabel={confirming === "approve" ? "Approve" : "Reopen"}
        message={
          confirming === "approve"
            ? `Approve ${grid.subjectName} for ${grid.className}? Totals, grades and positions are fixed and teachers can no longer change scores unless it is reopened.`
            : `Send ${grid.subjectName} back to draft so its scores can change again?`
        }
      />
    </div>
  );
};
