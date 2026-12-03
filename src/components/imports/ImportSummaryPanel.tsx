import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { IMPORT_KINDS } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

const NEXT_STEP: Record<ImportKind, string> = {
  subjects: "Your subjects are ready. Import your classes next so each one has a class teacher.",
  "subject-teachers": "Each class now lists its subject teachers on the Classes page.",
  classes: "Your classes are ready. Download a fresh students template: its class dropdown now lists them.",
  students: "Each pupil has been emailed a link to choose a password. The link lasts 7 days.",
  staff: "Each member of staff has been emailed a link to choose a password. The link lasts 7 days.",
  guardians: "Each guardian has been emailed an invitation. They show as pending on the pupil's page until they confirm.",
};

interface ImportSummaryPanelProps {
  kind: ImportKind;
  created: number;
  onAnother: () => void;
}

export const ImportSummaryPanel = ({ kind, created, onAnother }: ImportSummaryPanelProps) => (
  <Panel className="flex flex-col items-center px-6 py-10 text-center">
    <StatusSeal state="sealed" label="Imported" />
    <p className="figure mt-4 text-4xl">{created.toLocaleString()}</p>
    <h2 className="font-display text-lg font-semibold">{IMPORT_KINDS[kind].label} imported</h2>
    <p className="mt-1 max-w-md text-sm text-muted-foreground">{NEXT_STEP[kind]}</p>
    <Button variant="secondary" className="mt-6" onClick={onAnother}>Import another file</Button>
  </Panel>
);
