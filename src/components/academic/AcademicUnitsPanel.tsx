import { useState } from "react";
import { Edit2, GitBranch, Plus, Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { AcademicUnitFormModal, type UnitFormTarget } from "@/components/academic/AcademicUnitFormModal";
import { TreeRow } from "@/components/academic/TreeRow";
import { useAcademicUnitMutations } from "@/hooks/useAcademicUnitMutations";
import { useAcademicUnits } from "@/hooks/useAcademicUnits";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { suggestedTypeLabel } from "@/lib/academic";
import { CARD, DANGER_ICON_BUTTON, ICON_BUTTON, PRIMARY_BUTTON } from "@/lib/form-styles";
import type { AcademicUnit, TreeItem } from "@/types/academic";

const usageOf = (unit: AcademicUnit): string =>
  [
    [unit._count.gradeLevels, "levels"],
    [unit._count.subjects, "subjects"],
    [unit._count.classes, "classes"],
    [unit._count.curriculumNodes, "curriculum items"],
  ]
    .filter(([count]) => Number(count) > 0)
    .map(([count, what]) => `${count} ${what}`)
    .join(" · ");

/** The units tree above the level: faculties and departments, school sections, academy programmes. */
export const AcademicUnitsPanel = () => {
  const { data, isLoading, isError, refetch } = useAcademicUnits();
  const { labels } = useSchoolLabels();
  const { remove } = useAcademicUnitMutations();
  const [formTarget, setFormTarget] = useState<UnitFormTarget | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AcademicUnit | null>(null);

  const addUnder = (parent: TreeItem<AcademicUnit> | null): void =>
    setFormTarget({
      mode: "create",
      parent,
      suggestedType: suggestedTypeLabel(labels.units, parent ? parent.depth + 1 : 0),
    });

  const rootType = suggestedTypeLabel(labels.units, 0) || "unit";

  return (
    <section aria-labelledby="units-heading" className={CARD}>
      <header className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100">
        <div>
          <h2 id="units-heading" className="font-semibold text-foreground">Structure</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {labels.units.length > 0 ? labels.units.join(" → ") : "Units"} above your {labels.level.plural.toLowerCase()}.
          </p>
        </div>
        <button type="button" onClick={() => addUnder(null)} className={PRIMARY_BUTTON}>
          <Plus className="h-4 w-4" /> Add {rootType.toLowerCase()}
        </button>
      </header>

      {isLoading ? (
        <LoadingSpinner className="py-10" />
      ) : isError ? (
        <EmptyState
          title="Could not load the structure"
          description="Check your connection and try again."
          action={<button type="button" onClick={() => refetch()} className={PRIMARY_BUTTON}>Retry</button>}
        />
      ) : data && data.ordered.length > 0 ? (
        <ul>
          {data.ordered.map((unit) => (
            <TreeRow
              key={unit.id}
              depth={unit.depth}
              title={unit.code ? `${unit.name} (${unit.code})` : unit.name}
              typeLabel={unit.typeLabel}
              meta={usageOf(unit)}
              actions={
                <>
                  <button type="button" aria-label={`Add under ${unit.name}`} title="Add under" onClick={() => addUnder(unit)} className={ICON_BUTTON}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label={`Edit ${unit.name}`} title="Edit" onClick={() => setFormTarget({ mode: "edit", unit })} className={ICON_BUTTON}>
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label={`Delete ${unit.name}`} title="Delete" onClick={() => setDeleteTarget(unit)} className={DANGER_ICON_BUTTON}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              }
            />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={GitBranch}
          title="No structure yet"
          description={`Add a ${rootType.toLowerCase()} to group ${labels.level.plural.toLowerCase()}, ${labels.subject.plural.toLowerCase()} and ${labels.class.plural.toLowerCase()}. Schools without sections can skip this.`}
        />
      )}

      <AcademicUnitFormModal target={formTarget} onClose={() => setFormTarget(null)} />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title={`Delete ${deleteTarget?.typeLabel.toLowerCase() ?? "unit"}`}
        message={`Delete "${deleteTarget?.name}"? A unit that still has units, ${labels.level.plural.toLowerCase()}, ${labels.subject.plural.toLowerCase()}, ${labels.class.plural.toLowerCase()} or curriculum under it is kept.`}
        confirmLabel="Delete"
      />
    </section>
  );
};
