import { Download } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { saveBlob } from "@/lib/download";
import { CSV_MIME, formatBytes, IMPORT_KINDS, IMPORT_LIMITS, templateFileName, templateHeader } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

const ColumnChip = ({ name, required }: { name: string; required: boolean }) => (
  <code
    className={
      required
        ? "rounded-md bg-primary/10 px-2 py-1 text-[13px] font-medium text-primary"
        : "rounded-md border border-dashed border-input px-2 py-1 text-[13px] text-muted-foreground"
    }
  >
    {name}
  </code>
);

export const ImportTemplatePanel = ({ kind }: { kind: ImportKind }) => {
  const spec = IMPORT_KINDS[kind];
  const download = (): void => saveBlob(new Blob([`${templateHeader(kind)}\r\n`], { type: CSV_MIME }), templateFileName(kind));

  return (
    <Panel>
      <PanelHeader
        title="1. Fill in the template"
        description={spec.description}
        action={
          <Button variant="secondary" size="sm" onClick={download}>
            <Download aria-hidden="true" /> Template
          </Button>
        }
      />
      <div className="space-y-3 px-5 pb-5 pt-4 sm:px-6">
        <div className="flex flex-wrap gap-2" aria-label="Columns">
          {spec.required.map((name) => <ColumnChip key={name} name={name} required />)}
          {spec.optional.map((name) => <ColumnChip key={name} name={name} required={false} />)}
        </div>
        <p className="text-[13px] text-muted-foreground">
          Filled columns are required; dashed ones may be left out. Up to {IMPORT_LIMITS.MAX_ROWS.toLocaleString()} rows and{" "}
          {formatBytes(IMPORT_LIMITS.MAX_FILE_BYTES)}, saved as CSV (UTF-8). Never add a password column: everyone chooses their own.
        </p>
      </div>
    </Panel>
  );
};
