import { useState } from "react";
import { Plus, School } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { ClassFormModal } from "@/components/academic/ClassFormModal";
import { LevelAndUnitFilters } from "@/components/academic/LevelAndUnitFilters";
import { PaginationBar } from "@/components/academic/PaginationBar";
import { RecordActions } from "@/components/academic/RecordActions";
import { RecordsEmpty } from "@/components/academic/RecordsEmpty";
import { RecordTable } from "@/components/academic/RecordTable";
import { useClassMutations } from "@/hooks/useAcademicRecordMutations";
import { useClassesPage } from "@/hooks/useClassesPage";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { CLASS_STATUS, CLASS_STATUS_OPTIONS } from "@/lib/academic";
import { formatDateRange } from "@/lib/academic-forms";
import { PRIMARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { ClassSection, ClassStatus } from "@/types/class";

type FormState = { open: false } | { open: true; klass: ClassSection | null };

const STATUS_STYLE: Record<ClassStatus, string> = {
  [CLASS_STATUS.UPCOMING]: "bg-amber-50 text-amber-700",
  [CLASS_STATUS.RUNNING]: "bg-emerald-50 text-emerald-700",
  [CLASS_STATUS.COMPLETED]: "bg-slate-100 text-slate-600",
};

const statusLabel = (status: ClassStatus): string =>
  CLASS_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;

const ClassesPage = () => {
  const { labels, usesCohorts } = useSchoolLabels();
  const [filters, setFilters] = useState({ page: 1, gradeLevelId: "", unitId: "" });
  const { data, isLoading, isError } = useClassesPage(filters);
  const { remove } = useClassMutations();
  const [form, setForm] = useState<FormState>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<ClassSection | null>(null);
  const { class: klass, level } = labels;

  return (
    <div>
      <PageHeader
        title={klass.plural}
        description={`${klass.plural}, their teacher, dates and size`}
        action={
          <button type="button" onClick={() => setForm({ open: true, klass: null })} className={PRIMARY_BUTTON}>
            <Plus className="h-4 w-4" /> New {klass.singular}
          </button>
        }
      />

      <LevelAndUnitFilters gradeLevelId={filters.gradeLevelId} unitId={filters.unitId} onChange={(next) => setFilters({ ...next, page: 1 })} />

      {isLoading ? (
        <LoadingSpinner />
      ) : isError ? (
        <RecordsEmpty icon={School} title={`Could not load ${klass.plural.toLowerCase()}`} description="Check your connection and refresh the page." />
      ) : !data || data.items.length === 0 ? (
        <RecordsEmpty icon={School} title={`No ${klass.plural.toLowerCase()} found`} description={`Create ${klass.plural.toLowerCase()} to organise students.`} />
      ) : (
        <>
          <RecordTable headings={[klass.singular, `${level.singular} / unit`, ...(usesCohorts ? ["Dates"] : []), "Capacity", ...(usesCohorts ? ["Status"] : []), "Teacher", "Actions"]}>
            {data.items.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">
                  {row.name}
                  {row.section && <span className="ml-1.5 text-xs text-muted-foreground">({row.section})</span>}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {[row.gradeLevel?.name, row.unit?.name].filter(Boolean).join(" · ") || "—"}
                </td>
                {usesCohorts && <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{formatDateRange(row.startDate, row.endDate) || "—"}</td>}
                <td className="px-4 py-3 text-muted-foreground tabular-nums">{row.capacity || "No limit"}</td>
                {usesCohorts && (
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium px-2 py-0.5 rounded", STATUS_STYLE[row.status])}>{statusLabel(row.status)}</span>
                  </td>
                )}
                <td className="px-4 py-3">
                  {row.teacher ? (
                    <span className="font-medium">{row.teacher.firstName} {row.teacher.lastName}</span>
                  ) : (
                    <span className="text-muted-foreground text-xs">Unassigned</span>
                  )}
                  {row.subjectTeachers && row.subjectTeachers.length > 0 && (
                    <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                      {row.subjectTeachers.map((st) => (
                        <li key={st.subject}>{st.subject} · {st.teacher}</li>
                      ))}
                    </ul>
                  )}
                </td>
                <td className="px-4 py-3">
                  <RecordActions name={row.name} onEdit={() => setForm({ open: true, klass: row })} onDelete={() => setDeleteTarget(row)} />
                </td>
              </tr>
            ))}
          </RecordTable>
          <PaginationBar meta={data.meta} onPageChange={(page) => setFilters({ ...filters, page })} />
        </>
      )}

      <ClassFormModal open={form.open} klass={form.open ? form.klass : null} onClose={() => setForm({ open: false })} />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title={`Delete ${klass.singular.toLowerCase()}`}
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
};

export default ClassesPage;
