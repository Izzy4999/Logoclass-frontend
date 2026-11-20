import { useState } from "react";
import { GraduationCap, Plus } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { GradeLevelFormModal } from "@/components/academic/GradeLevelFormModal";
import { RecordActions } from "@/components/academic/RecordActions";
import { RecordsEmpty } from "@/components/academic/RecordsEmpty";
import { RecordTable } from "@/components/academic/RecordTable";
import { useGradeLevelMutations } from "@/hooks/useAcademicRecordMutations";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { PRIMARY_BUTTON } from "@/lib/form-styles";
import type { GradeLevel } from "@/types/class";

type FormState = { open: false } | { open: true; level: GradeLevel | null };

const GradeLevelsPage = () => {
  const { labels } = useSchoolLabels();
  const { data: levels, isLoading, isError } = useGradeLevels();
  const { remove } = useGradeLevelMutations();
  const [form, setForm] = useState<FormState>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<GradeLevel | null>(null);
  const { level, class: klass } = labels;

  return (
    <div>
      <PageHeader
        title={level.plural}
        description={`${level.plural} in promotion order`}
        action={
          <button type="button" onClick={() => setForm({ open: true, level: null })} className={PRIMARY_BUTTON}>
            <Plus className="h-4 w-4" /> New {level.singular}
          </button>
        }
      />

      {isLoading ? (
        <LoadingSpinner />
      ) : isError ? (
        <RecordsEmpty icon={GraduationCap} title={`Could not load ${level.plural.toLowerCase()}`} description="Check your connection and refresh the page." />
      ) : !levels || levels.length === 0 ? (
        <RecordsEmpty icon={GraduationCap} title={`No ${level.plural.toLowerCase()} yet`} description={`Add ${level.plural.toLowerCase()}, or apply a template in Academic setup. Academies can skip this.`} />
      ) : (
        <RecordTable headings={["Order", "Name", labels.units[0] ?? "Section", "Description", klass.plural, "Actions"]}>
          {levels.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 w-16">
                <span className="h-7 w-7 inline-flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">{row.order}</span>
              </td>
              <td className="px-4 py-3 font-medium">{row.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.unit?.name ?? "—"}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.description ?? "—"}</td>
              <td className="px-4 py-3 text-muted-foreground tabular-nums">{row.classCount ?? 0}</td>
              <td className="px-4 py-3">
                <RecordActions name={row.name} onEdit={() => setForm({ open: true, level: row })} onDelete={() => setDeleteTarget(row)} />
              </td>
            </tr>
          ))}
        </RecordTable>
      )}

      <GradeLevelFormModal open={form.open} level={form.open ? form.level : null} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title={`Delete ${level.singular.toLowerCase()}`}
        message={`Delete "${deleteTarget?.name}"? A ${level.singular.toLowerCase()} that still has ${klass.plural.toLowerCase()} is kept.`}
        confirmLabel="Delete"
      />
    </div>
  );
};

export default GradeLevelsPage;
