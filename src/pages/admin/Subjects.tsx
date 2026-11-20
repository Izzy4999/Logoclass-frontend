import { useState } from "react";
import { BookOpen, Plus } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { LevelAndUnitFilters } from "@/components/academic/LevelAndUnitFilters";
import { PaginationBar } from "@/components/academic/PaginationBar";
import { RecordActions } from "@/components/academic/RecordActions";
import { RecordsEmpty } from "@/components/academic/RecordsEmpty";
import { RecordTable } from "@/components/academic/RecordTable";
import { SubjectFormModal } from "@/components/academic/SubjectFormModal";
import { useSubjectMutations } from "@/hooks/useAcademicRecordMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useSubjectsPage } from "@/hooks/useSubjectsPage";
import { SUBJECT_CATEGORY, SUBJECT_CATEGORY_OPTIONS } from "@/lib/academic";
import { PRIMARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { Subject } from "@/types/class";

type FormState = { open: false } | { open: true; subject: Subject | null };

const categoryLabel = (subject: Subject): string =>
  SUBJECT_CATEGORY_OPTIONS.find((option) => option.value === subject.category)?.label ?? subject.category;

const SubjectsPage = () => {
  const { labels } = useSchoolLabels();
  const [filters, setFilters] = useState({ page: 1, gradeLevelId: "", unitId: "" });
  const { data, isLoading, isError } = useSubjectsPage(filters);
  const { remove } = useSubjectMutations();
  const [form, setForm] = useState<FormState>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<Subject | null>(null);
  const { subject, level } = labels;

  return (
    <div>
      <PageHeader
        title={subject.plural}
        description={`${subject.plural} offered, who owns them and how they count`}
        action={
          <button type="button" onClick={() => setForm({ open: true, subject: null })} className={PRIMARY_BUTTON}>
            <Plus className="h-4 w-4" /> New {subject.singular}
          </button>
        }
      />

      <LevelAndUnitFilters gradeLevelId={filters.gradeLevelId} unitId={filters.unitId} onChange={(next) => setFilters({ ...next, page: 1 })} />

      {isLoading ? (
        <LoadingSpinner />
      ) : isError ? (
        <RecordsEmpty icon={BookOpen} title={`Could not load ${subject.plural.toLowerCase()}`} description="Check your connection and refresh the page." />
      ) : !data || data.items.length === 0 ? (
        <RecordsEmpty icon={BookOpen} title={`No ${subject.plural.toLowerCase()} found`} description={`Add ${subject.plural.toLowerCase()} to assign to ${labels.class.plural.toLowerCase()} and teachers.`} />
      ) : (
        <>
          <RecordTable headings={["Name", "Code", level.singular, "Owned by", "Type", "Credits", "Actions"]}>
            {data.items.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">{row.name}</td>
                <td className="px-4 py-3">
                  {row.code ? <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{row.code}</span> : "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{row.gradeLevel?.name ?? `All ${level.plural.toLowerCase()}`}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.unit?.name ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-medium px-2 py-0.5 rounded", row.category === SUBJECT_CATEGORY.CORE ? "bg-primary/10 text-primary" : "bg-amber-50 text-amber-700")}>
                    {categoryLabel(row)}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground tabular-nums">{row.creditUnits ?? 0}</td>
                <td className="px-4 py-3">
                  <RecordActions name={row.name} onEdit={() => setForm({ open: true, subject: row })} onDelete={() => setDeleteTarget(row)} />
                </td>
              </tr>
            ))}
          </RecordTable>
          <PaginationBar meta={data.meta} onPageChange={(page) => setFilters({ ...filters, page })} />
        </>
      )}

      <SubjectFormModal open={form.open} subject={form.open ? form.subject : null} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title={`Delete ${subject.singular.toLowerCase()}`}
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
};

export default SubjectsPage;
