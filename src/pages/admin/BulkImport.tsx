import PageHeader from "@/components/shared/PageHeader";
import { ImportConfirmPanel } from "@/components/imports/ImportConfirmPanel";
import { ImportKindTabs } from "@/components/imports/ImportKindTabs";
import { ImportPreviewTable } from "@/components/imports/ImportPreviewTable";
import { ImportProblemList } from "@/components/imports/ImportProblemList";
import { ImportSummaryPanel } from "@/components/imports/ImportSummaryPanel";
import { ImportTemplatePanel } from "@/components/imports/ImportTemplatePanel";
import { ImportUploadForm } from "@/components/imports/ImportUploadForm";
import { Skeleton } from "@/components/ui/Skeleton";
import { useBulkImport } from "@/hooks/useBulkImport";
import { useImportKind } from "@/hooks/useImportKind";
import type { ImportKind } from "@/types/import";

const ImportFlow = ({ kind }: { kind: ImportKind }) => {
  const { file, uploaded, check, run, reset } = useBulkImport(kind);
  const result = check.data;

  if (run.data) return <ImportSummaryPanel kind={kind} created={run.data.created} onAnother={reset} />;

  return (
    <>
      <ImportTemplatePanel kind={kind} />
      {!result && <ImportUploadForm isChecking={check.isPending} onCheck={(chosen) => check.mutate(chosen)} />}
      {check.isPending && <Skeleton className="h-40 rounded-panel" />}
      {result && file && (
        <>
          <ImportConfirmPanel
            check={result}
            fileName={file.name}
            isImporting={run.isPending}
            uploaded={uploaded}
            onConfirm={() => run.mutate(file)}
            onCancel={reset}
          />
          {result.reportCsv && <ImportProblemList kind={kind} problems={result.problems} reportCsv={result.reportCsv} />}
          <ImportPreviewTable check={result} />
        </>
      )}
    </>
  );
};

const BulkImportPage = () => {
  const { kinds, kind, setKind } = useImportKind();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Bulk import"
        description="Set up your school from spreadsheets: staff, subjects, classes, students and guardians, in that order. A file is imported only when every row is correct."
        className="mb-0"
        action={<ImportKindTabs kinds={kinds} active={kind} onChange={setKind} />}
      />
      <ImportFlow key={kind} kind={kind} />
    </div>
  );
};

export default BulkImportPage;
