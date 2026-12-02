import { useState } from "react";
import { Archive, Pencil, Plus, Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { Skeleton } from "@/components/ui/Skeleton";
import { AssessmentComponentFormModal } from "@/components/results/AssessmentComponentFormModal";
import { useAssessmentComponentMutations } from "@/hooks/useAssessmentComponentMutations";
import { useAssessmentComponents } from "@/hooks/useAssessmentComponents";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useSubjectOptions } from "@/hooks/useSubjectOptions";
import { CARD, DANGER_ICON_BUTTON, ICON_BUTTON, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { WEIGHTS_WHOLE } from "@/lib/results";
import { cn } from "@/lib/utils";
import type { AssessmentComponent } from "@/types/result";

type Pending = { kind: "retire" | "delete"; component: AssessmentComponent } | null;

export const AssessmentComponentsPanel = () => {
  const { labels } = useSchoolLabels();
  const [subjectId, setSubjectId] = useState("");
  const [editing, setEditing] = useState<AssessmentComponent | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const { data: subjects } = useSubjectOptions();
  const { data, isLoading, isError } = useAssessmentComponents(subjectId || undefined);
  const { update, remove } = useAssessmentComponentMutations();

  const total = Number(data?.weightsTotal ?? 0);
  const complete = total === WEIGHTS_WHOLE;
  const showsOwn = !subjectId || data?.source === "SUBJECT";
  const openForm = (component: AssessmentComponent | null): void => {
    setEditing(component);
    setFormOpen(true);
  };
  const confirm = (): void => {
    if (!pending) return;
    const done = { onSuccess: () => setPending(null) };
    if (pending.kind === "delete") remove.mutate(pending.component.id, done);
    else update.mutate({ id: pending.component.id, input: { retired: true } }, done);
  };

  return (
    <section className={cn(CARD, "p-5")} aria-labelledby="components-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <h2 id="components-heading" className="text-base font-semibold">Assessment components</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            The parts of each {labels.subject.singular.toLowerCase()}'s score. Weights must add up to {WEIGHTS_WHOLE} before results can be approved.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <label className="text-xs font-medium text-muted-foreground" htmlFor="components-owner">
            Set for
            <select id="components-owner" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className={cn(inputClass(), "min-w-56")}>
              <option value="">Every {labels.subject.singular.toLowerCase()} (school default)</option>
              {subjects?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <button type="button" className={PRIMARY_BUTTON} onClick={() => openForm(null)}>
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </div>

      {subjectId && data?.source === "SCHOOL_DEFAULT" && (
        <p className="mb-3 rounded-lg bg-slate-50 px-3 py-2 text-sm text-muted-foreground">
          This {labels.subject.singular.toLowerCase()} uses the school default set below. Adding a component here gives it a set of its own.
        </p>
      )}

      {isLoading && <Skeleton className="h-28 w-full" />}
      {isError && <p className="text-sm text-destructive">The components could not be loaded.</p>}
      {data && data.components.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">No components yet. Add a test, an assignment or an exam.</p>
      )}
      {data && data.components.length > 0 && (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="py-2 font-medium">Component</th>
              <th className="py-2 font-medium text-right">Out of</th>
              <th className="py-2 font-medium text-right">Weight</th>
              <th className="py-2" aria-label="Actions" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.components.map((c) => (
              <tr key={c.id}>
                <td className="py-2.5 font-medium">{c.name}</td>
                <td className="py-2.5 text-right tabular-nums">{Number(c.maxScore)}</td>
                <td className="py-2.5 text-right tabular-nums">{Number(c.weight)}%</td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  {showsOwn && (
                    <>
                      <button type="button" className={ICON_BUTTON} aria-label={`Edit ${c.name}`} onClick={() => openForm(c)}>
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button type="button" className={ICON_BUTTON} aria-label={`Retire ${c.name}`} onClick={() => setPending({ kind: "retire", component: c })}>
                        <Archive className="h-4 w-4" />
                      </button>
                      <button type="button" className={DANGER_ICON_BUTTON} aria-label={`Delete ${c.name}`} onClick={() => setPending({ kind: "delete", component: c })}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="pt-3 text-sm font-medium" colSpan={2}>Total weight</td>
              <td className={cn("pt-3 text-right font-semibold tabular-nums", complete ? "text-emerald-700" : "text-amber-700")}>
                {total}%
              </td>
              <td className="pt-3 pl-3 text-xs text-muted-foreground">{complete ? "Ready" : `Needs ${WEIGHTS_WHOLE}%`}</td>
            </tr>
          </tfoot>
        </table>
      )}

      <AssessmentComponentFormModal
        open={formOpen}
        component={editing}
        subjectId={subjectId || undefined}
        onClose={() => setFormOpen(false)}
      />
      <ConfirmDialog
        open={pending !== null}
        onClose={() => setPending(null)}
        onConfirm={confirm}
        loading={update.isPending || remove.isPending}
        variant={pending?.kind === "delete" ? "danger" : "warning"}
        title={pending?.kind === "delete" ? "Delete component" : "Retire component"}
        confirmLabel={pending?.kind === "delete" ? "Delete" : "Retire"}
        message={
          pending?.kind === "delete"
            ? `Delete "${pending.component.name}"? This only works while it has no scores.`
            : `Retire "${pending?.component.name ?? ""}"? Results that used it keep it; new entry stops offering it.`
        }
      />
    </section>
  );
};
