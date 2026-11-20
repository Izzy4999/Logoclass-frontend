import { useAcademicUnits } from "@/hooks/useAcademicUnits";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";

interface LevelAndUnitFiltersProps {
  gradeLevelId: string;
  unitId: string;
  onChange: (filters: { gradeLevelId: string; unitId: string }) => void;
}

const FILTER_CLASS =
  "px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/30 bg-white";

/** Level and unit filters; each select shows only when the school has something to filter by. */
export const LevelAndUnitFilters = ({ gradeLevelId, unitId, onChange }: LevelAndUnitFiltersProps) => {
  const { labels } = useSchoolLabels();
  const { data: levels } = useGradeLevels();
  const { data: units } = useAcademicUnits();

  return (
    <div className="flex flex-wrap gap-3 mb-5">
      {levels && levels.length > 0 && (
        <select aria-label={`Filter by ${labels.level.singular.toLowerCase()}`} value={gradeLevelId} onChange={(e) => onChange({ gradeLevelId: e.target.value, unitId })} className={FILTER_CLASS}>
          <option value="">All {labels.level.plural.toLowerCase()}</option>
          {levels.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
        </select>
      )}
      {units && units.ordered.length > 0 && (
        <select aria-label="Filter by unit" value={unitId} onChange={(e) => onChange({ gradeLevelId, unitId: e.target.value })} className={FILTER_CLASS}>
          <option value="">All units</option>
          {units.ordered.map((unit) => <option key={unit.id} value={unit.id}>{unit.typeLabel}: {unit.name}</option>)}
        </select>
      )}
    </div>
  );
};
