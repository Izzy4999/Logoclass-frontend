import { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { AxiosError } from "axios";
import { Loader2, Save, Undo2 } from "lucide-react";

import { PaginationBar } from "@/components/academic/PaginationBar";
import { CorrectionFormModal, type CorrectionTarget } from "@/components/results/CorrectionFormModal";
import { ScoreCell } from "@/components/results/ScoreCell";
import { useAuth } from "@/hooks/useAuth";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useSaveScores } from "@/hooks/useSaveScores";
import { useUnsavedChangesWarning } from "@/hooks/useUnsavedChangesWarning";
import { CARD, PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/lib/form-styles";
import { GRID_PAGE_SIZE } from "@/lib/results";
import { cellKey, cellOfDetail, entryOf, gridCells } from "@/lib/results-grid";
import { cn } from "@/lib/utils";
import { scoreGridSchema, type ScoreGridForm } from "@/schemas/results";
import type { ApiError } from "@/types/api";
import type { ResultGrid, ScoreEntry } from "@/types/result";

interface ScoreGridProps {
  grid: ResultGrid;
}

const pageMeta = (page: number, total: number) => ({
  page,
  limit: GRID_PAGE_SIZE,
  total,
  totalPages: Math.ceil(total / GRID_PAGE_SIZE),
});

export const ScoreGrid = ({ grid }: ScoreGridProps) => {
  const { can } = useAuth();
  const { sheetKey } = useResultsSelection();
  const save = useSaveScores(sheetKey);
  const [page, setPage] = useState(1);
  const [correcting, setCorrecting] = useState<CorrectionTarget | null>(null);
  const maxByComponent = useMemo(
    () => new Map(grid.components.map((c) => [c.id, Number(c.maxScore)])),
    [grid.components],
  );
  const form = useForm<ScoreGridForm>({
    resolver: zodResolver(scoreGridSchema(maxByComponent)),
    defaultValues: { cells: gridCells(grid) },
  });
  const { handleSubmit, reset, setError, formState } = form;
  const dirtyCells = Object.keys(formState.dirtyFields.cells ?? {});

  // A refetch (after approval, a correction, or returning to the tab) refreshes saved cells but never what is being typed.
  useEffect(() => {
    reset({ cells: gridCells(grid) }, { keepDirtyValues: true });
  }, [grid, reset]);
  useUnsavedChangesWarning(dirtyCells.length > 0);

  const published = grid.sheet?.status === "PUBLISHED";
  const canCorrect = published && can("CORRECT_RESULTS");
  const rows = grid.students.slice((page - 1) * GRID_PAGE_SIZE, page * GRID_PAGE_SIZE);

  const submit = (values: ScoreGridForm): void => {
    const entries = dirtyCells
      .map((key) => entryOf(key, values.cells[key] ?? ""))
      .filter((entry): entry is ScoreEntry => entry !== null);
    if (entries.length === 0) return;
    save.mutate(entries, {
      onSuccess: (response) => reset({ cells: gridCells(response.data.data) }),
      // Typed scores stay in the form; cells the server refused are marked.
      onError: (error: AxiosError<ApiError>) =>
        (error.response?.data?.details ?? []).forEach((detail) => {
          const cell = cellOfDetail(detail.field, entries);
          if (cell) setError(`cells.${cell}`, { message: detail.message });
        }),
    });
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(submit)} className={cn(CARD, "overflow-hidden")}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="w-10 px-3 py-2.5 text-left font-medium">#</th>
                <th className="px-3 py-2.5 text-left font-medium">Student</th>
                {grid.components.map((c) => (
                  <th key={c.id} className="px-1 py-2.5 text-right font-medium">
                    <span className="block normal-case text-foreground">{c.name}</span>
                    <span className="block font-normal">/{Number(c.maxScore)} · {Number(c.weight)}%</span>
                  </th>
                ))}
                <th className="px-3 py-2.5 text-right font-medium">Total</th>
                <th className="px-3 py-2.5 text-center font-medium">Grade</th>
                <th className="px-3 py-2.5 text-right font-medium">Position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((student, i) => {
                const row = (page - 1) * GRID_PAGE_SIZE + i;
                const name = `${student.lastName} ${student.firstName}`;
                return (
                  <tr key={student.studentId} className="hover:bg-accent/40">
                    <td className="px-3 py-1 text-muted-foreground tabular-nums">{row + 1}</td>
                    <td className="px-3 py-1 font-medium whitespace-nowrap">{name}</td>
                    {grid.components.map((c, column) =>
                      canCorrect && student.resultId ? (
                        <td key={c.id} className="p-1 text-right">
                          <button
                            type="button"
                            className="w-16 rounded-md px-2 py-1.5 text-right tabular-nums hover:ring-1 hover:ring-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                            aria-label={`Correct ${c.name} for ${name}`}
                            onClick={() =>
                              setCorrecting({
                                resultId: student.resultId!,
                                studentName: name,
                                componentId: c.id,
                                componentName: c.name,
                                maxScore: c.maxScore,
                                current: student.scores[c.id],
                              })
                            }
                          >
                            {form.getValues(`cells.${cellKey(student.studentId, c.id)}`) || "0"}
                          </button>
                        </td>
                      ) : (
                        <ScoreCell
                          key={c.id}
                          cell={cellKey(student.studentId, c.id)}
                          row={row}
                          column={column}
                          label={`${c.name} for ${name}`}
                          readOnly={!grid.canEdit}
                        />
                      ),
                    )}
                    <td className="px-3 py-1 text-right font-semibold tabular-nums">{student.total ?? "0.00"}</td>
                    <td className="px-3 py-1 text-center font-semibold">{student.grade ?? ""}</td>
                    <td className="px-3 py-1 text-right tabular-nums">{student.position ?? 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 pb-3">
          <PaginationBar meta={pageMeta(page, grid.students.length)} onPageChange={setPage} />
        </div>
        {grid.canEdit && (
          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Type a score, <kbd className="rounded bg-slate-100 px-1">ABS</kbd> for absent (counts 0) or{" "}
              <kbd className="rounded bg-slate-100 px-1">EX</kbd> for exempt (left out). Enter and the arrow keys move down and up.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground tabular-nums">{dirtyCells.length} unsaved</span>
              <button type="button" className={SECONDARY_BUTTON} disabled={dirtyCells.length === 0 || save.isPending} onClick={() => reset()}>
                <Undo2 className="h-4 w-4" /> Discard
              </button>
              <button type="submit" className={PRIMARY_BUTTON} disabled={dirtyCells.length === 0 || save.isPending}>
                {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save scores
              </button>
            </div>
          </div>
        )}
      </form>
      <CorrectionFormModal target={correcting} onClose={() => setCorrecting(null)} />
    </FormProvider>
  );
};
