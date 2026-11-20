import InfiniteSelect from "@/components/shared/InfiniteSelect";
import { fetchSubjectsPage } from "@/api/academic";
import { useAcademicUnits } from "@/hooks/useAcademicUnits";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { ACADEMIC_QUERY_KEY, PROGRAMME_LABEL } from "@/lib/academic";
import { inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { Subject } from "@/types/class";

export type OwnerKind = "subject" | "unit";

export interface OwnerChoice {
  kind: OwnerKind;
  id: string;
  name: string;
}

interface CurriculumOwnerPickerProps {
  value: OwnerChoice | null;
  kind: OwnerKind;
  onKindChange: (kind: OwnerKind) => void;
  onChange: (choice: OwnerChoice | null) => void;
}

const INDENT = "   ";

/** Chooses whose curriculum to edit: a subject's, or a programme's (any unit). */
export const CurriculumOwnerPicker = ({ value, kind, onKindChange, onChange }: CurriculumOwnerPickerProps) => {
  const { labels } = useSchoolLabels();
  const { data: units } = useAcademicUnits();
  const kinds: { kind: OwnerKind; label: string }[] = [
    { kind: "subject", label: labels.subject.singular },
    { kind: "unit", label: PROGRAMME_LABEL },
  ];

  return (
    <div className="flex flex-wrap items-end gap-3 mb-5">
      <div role="radiogroup" aria-label="Curriculum belongs to" className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
        {kinds.map((option) => (
          <button
            key={option.kind}
            type="button"
            role="radio"
            aria-checked={kind === option.kind}
            onClick={() => onKindChange(option.kind)}
            className={cn(
              "px-3 py-1.5 text-sm rounded-md transition",
              kind === option.kind ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="min-w-[18rem]">
        {kind === "subject" ? (
          <InfiniteSelect<Subject>
            value={value?.kind === "subject" ? value.id : ""}
            onChange={(id, subject) => onChange(subject ? { kind: "subject", id, name: subject.name } : null)}
            placeholder={`Choose a ${labels.subject.singular.toLowerCase()}`}
            queryKey={[...ACADEMIC_QUERY_KEY.SUBJECTS, "picker"]}
            fetcher={fetchSubjectsPage}
            getLabel={(subject) => (subject.code ? `${subject.code} · ${subject.name}` : subject.name)}
            getValue={(subject) => subject.id}
            getSublabel={(subject) => subject.unit?.name ?? subject.gradeLevel?.name ?? ""}
          />
        ) : (
          <select
            aria-label="Programme"
            value={value?.kind === "unit" ? value.id : ""}
            onChange={(event) => {
              const unit = units?.ordered.find((u) => u.id === event.target.value);
              onChange(unit ? { kind: "unit", id: unit.id, name: unit.name } : null);
            }}
            className={cn(inputClass(), "mt-0")}
          >
            <option value="">Choose a unit</option>
            {units?.ordered.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {INDENT.repeat(unit.depth)}{unit.typeLabel}: {unit.name}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};
