import { useAcademicUnits } from "@/hooks/useAcademicUnits";
import { inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

interface ProgrammePickerProps {
  value: string;
  onChange: (unitId: string) => void;
}

export const ProgrammePicker = ({ value, onChange }: ProgrammePickerProps) => {
  const { data } = useAcademicUnits();
  return (
    <select aria-label="Programme" value={value} onChange={(e) => onChange(e.target.value)} className={cn(inputClass(false), "mt-0 w-72")}>
      <option value="">Choose a programme…</option>
      {data?.ordered.map((unit) => (
        <option key={unit.id} value={unit.id}>
          {" ".repeat(unit.depth * 2)}
          {unit.name}
        </option>
      ))}
    </select>
  );
};
