import { useState } from "react";
import { Download, Loader2, Send } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { SheetStatusBadge } from "@/components/results/SheetStatusBadge";
import { useAuth } from "@/hooks/useAuth";
import { useDownloadReportCards } from "@/hooks/useDownloadReportCards";
import { useResultSheets } from "@/hooks/useResultSheets";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useSheetWorkflow } from "@/hooks/useSheetWorkflow";
import { CARD, PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/lib/form-styles";
import { RESULTS_READER_PERMISSIONS } from "@/lib/results";
import { cn } from "@/lib/utils";

/** Every subject sheet of the chosen class and term, with publishing for the whole class. */
export const ClassResultsBar = () => {
  const { can, canAny } = useAuth();
  const { labels } = useSchoolLabels();
  const { classTerm, subjectId, select } = useResultsSelection();
  const { data: sheets, isLoading, isError } = useResultSheets(classTerm, canAny(RESULTS_READER_PERMISSIONS));
  const { publish } = useSheetWorkflow();
  const { wholeClass } = useDownloadReportCards();
  const [confirming, setConfirming] = useState(false);

  if (!classTerm || !canAny(RESULTS_READER_PERMISSIONS)) return null;
  const drafts = sheets?.filter((s) => s.status === "DRAFT").length ?? 0;
  const approved = sheets?.filter((s) => s.status === "APPROVED").length ?? 0;
  const published = sheets?.filter((s) => s.status === "PUBLISHED").length ?? 0;
  const canPublish = can("PUBLISH_RESULTS") && approved > 0 && drafts === 0;
  const className = labels.class.singular.toLowerCase();

  return (
    <section className={cn(CARD, "p-4")} aria-label={`${labels.class.singular} results`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm">
          <span className="font-semibold">{sheets?.length ?? 0} sheets</span>
          <span className="text-muted-foreground"> · {drafts} draft · {approved} approved · {published} published</span>
        </div>
        <div className="flex gap-2">
          {published > 0 && (
            <button
              type="button"
              className={SECONDARY_BUTTON}
              disabled={wholeClass.isPending}
              onClick={() => wholeClass.mutate({ key: classTerm, fileName: "report-cards.pdf" })}
            >
              {wholeClass.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              All report cards
            </button>
          )}
          {can("PUBLISH_RESULTS") && (
            <button
              type="button"
              className={PRIMARY_BUTTON}
              disabled={!canPublish}
              title={drafts > 0 ? `Approve every ${labels.subject.singular.toLowerCase()} first` : undefined}
              onClick={() => setConfirming(true)}
            >
              <Send className="h-4 w-4" /> Publish {className} results
            </button>
          )}
        </div>
      </div>
      {isLoading && <p className="mt-3 text-sm text-muted-foreground">Loading sheets…</p>}
      {isError && <p className="mt-3 text-sm text-destructive">The sheets could not be loaded.</p>}
      {sheets && sheets.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {sheets.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => select({ subjectId: s.subjectId, tab: "scores" })}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition hover:bg-slate-50",
                  s.subjectId === subjectId ? "border-primary/50 bg-primary/5" : "border-slate-200",
                )}
              >
                {s.subjectName}
                <SheetStatusBadge status={s.status} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => publish.mutate(classTerm, { onSettled: () => setConfirming(false) })}
        loading={publish.isPending}
        variant="warning"
        title="Publish results"
        confirmLabel="Publish"
        message={`Publish ${approved} approved sheets? Students will see their report cards, and published scores can only change through an audited correction.`}
      />
    </section>
  );
};
