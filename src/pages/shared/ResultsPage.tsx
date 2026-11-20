import { ClipboardList } from "lucide-react";

import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { ClassResultsBar } from "@/components/results/ClassResultsBar";
import { ReportCardsPanel } from "@/components/results/ReportCardsPanel";
import { ResultFilters } from "@/components/results/ResultFilters";
import { ScoreGrid } from "@/components/results/ScoreGrid";
import { SheetActions } from "@/components/results/SheetActions";
import { useResultGrid } from "@/hooks/useResultGrid";
import { useResultsSelection, type ResultsTab } from "@/hooks/useResultsSelection";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { cn } from "@/lib/utils";

const TABS: { value: ResultsTab; label: string }[] = [
  { value: "scores", label: "Scores" },
  { value: "report-cards", label: "Report cards and comments" },
];

const ResultsPage = () => {
  const { labels } = useSchoolLabels();
  const { classTerm, sheetKey, tab, select } = useResultsSelection();
  const { data: grid, isLoading, isError } = useResultGrid(tab === "scores" ? sheetKey : null);
  const sheetName = sheetKey ? `${sheetKey.classId}:${sheetKey.subjectId}:${sheetKey.termId}` : "";

  return (
    <div className="space-y-5">
      <PageHeader
        title="Results"
        description={`Enter scores for a ${labels.class.singular.toLowerCase()} and ${labels.subject.singular.toLowerCase()}, then approve, publish and print report cards.`}
        className="mb-0"
      />
      <ResultFilters />
      <ClassResultsBar />
      {classTerm && (
        <div role="tablist" className="flex gap-1 border-b border-slate-200">
          {TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={tab === t.value}
              onClick={() => select({ tab: t.value })}
              className={cn(
                "-mb-px border-b-2 px-3 py-2 text-sm font-medium transition",
                tab === t.value ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      {!classTerm && (
        <EmptyState
          icon={ClipboardList}
          title={`Choose a ${labels.class.singular.toLowerCase()} and ${labels.term.singular.toLowerCase()}`}
          description="Results are entered and published per class and term."
        />
      )}
      {classTerm && tab === "report-cards" && <ReportCardsPanel />}
      {classTerm && tab === "scores" && !sheetKey && (
        <EmptyState icon={ClipboardList} title={`Choose a ${labels.subject.singular.toLowerCase()}`} description="Pick one above, or a sheet from the list." />
      )}
      {tab === "scores" && sheetKey && isLoading && <Skeleton className="h-80 w-full" />}
      {tab === "scores" && sheetKey && isError && (
        <p className="text-sm text-destructive">This sheet could not be loaded. You may not teach this {labels.subject.singular.toLowerCase()} in this {labels.class.singular.toLowerCase()}.</p>
      )}
      {tab === "scores" && grid && grid.students.length === 0 && (
        <EmptyState title="No students on this list" description="Enrol students in the class for this year; electives list only registered students." />
      )}
      {tab === "scores" && grid && grid.students.length > 0 && (
        <div className="space-y-3">
          <SheetActions grid={grid} />
          {grid.components.length === 0 ? (
            <EmptyState title="No assessment components" description="Set up the components and weights under Results setup first." />
          ) : (
            <ScoreGrid key={sheetName} grid={grid} />
          )}
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
