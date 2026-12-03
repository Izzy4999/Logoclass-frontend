import { Download } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { useImportTemplate } from "@/hooks/useImportTemplate";
import { formatBytes, IMPORT_KINDS, IMPORT_LIMITS } from "@/lib/imports";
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
  const download = useImportTemplate(kind);

  return (
    <Panel>
      <PanelHeader
        title="1. Fill in the template"
        description={spec.description}
        action={
          <Button variant="secondary" size="sm" onClick={() => download.mutate()} disabled={download.isPending}>
            <Download aria-hidden="true" /> {download.isPending ? "Preparing…" : "Excel template"}
          </Button>
        }
      />
      <div className="space-y-3 px-5 pb-5 pt-4 sm:px-6">
        <div className="flex flex-wrap gap-2" aria-label="Columns">
          {spec.required.map((name) => <ColumnChip key={name} name={name} required />)}
          {spec.optional.map((name) => <ColumnChip key={name} name={name} required={false} />)}
        </div>
        <p className="text-[13px] text-muted-foreground">
          Filled columns are required; dashed ones may be left out. Columns with a dropdown only accept what your school already has,
          so download a fresh template after each step. Up to {IMPORT_LIMITS.MAX_ROWS.toLocaleString()} rows and{" "}
          {formatBytes(IMPORT_LIMITS.MAX_FILE_BYTES)}; a CSV with the same columns works too. Never add a password column: everyone chooses their own.
        </p>
      </div>
    </Panel>
  );
};
