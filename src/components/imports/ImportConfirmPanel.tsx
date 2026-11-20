import { Upload } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { IMPORT_KINDS } from "@/lib/imports";
import type { ImportCheck } from "@/types/import";

interface ImportConfirmPanelProps {
  check: ImportCheck;
  fileName: string;
  isImporting: boolean;
  uploaded: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ImportConfirmPanel = ({ check, fileName, isImporting, uploaded, onConfirm, onCancel }: ImportConfirmPanelProps) => {
  const ready = check.problems.length === 0;
  const label = IMPORT_KINDS[check.kind].label.toLowerCase();
  return (
    <Panel>
      <PanelHeader
        title="3. Import"
        description={
          ready
            ? `${fileName}: all ${check.totalRows.toLocaleString()} rows passed. Importing adds every row at once.`
            : `${fileName}: ${check.validRows.toLocaleString()} of ${check.totalRows.toLocaleString()} rows passed. A file imports only when every row passes.`
        }
      />
      <div className="flex flex-wrap items-center gap-3 px-5 pb-5 pt-4 sm:px-6">
        <Button onClick={onConfirm} disabled={!ready || isImporting}>
          <Upload aria-hidden="true" />
          {isImporting ? "Importing…" : `Import ${check.totalRows.toLocaleString()} ${label}`}
        </Button>
        <Button variant="ghost" onClick={onCancel} disabled={isImporting}>Choose another file</Button>
        {isImporting && (
          <div className="flex min-w-[200px] flex-1 items-center gap-3" role="status" aria-live="polite">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full origin-left rounded-full bg-primary transition-transform" style={{ transform: `scaleX(${uploaded / 100})` }} />
            </div>
            <span className="text-[13px] tabular-nums text-muted-foreground">
              {uploaded < 100 ? `Uploading ${uploaded}%` : "Saving…"}
            </span>
          </div>
        )}
      </div>
    </Panel>
  );
};
