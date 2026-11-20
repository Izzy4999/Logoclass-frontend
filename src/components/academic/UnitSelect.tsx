import type { SelectHTMLAttributes } from "react";

import { useAcademicUnits } from "@/hooks/useAcademicUnits";
import { inputClass } from "@/lib/form-styles";

const INDENT = "   ";

type UnitSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  emptyLabel: string;
  hasError?: boolean;
};

/** The units tree as one indented select; spreads react-hook-form's register() props. */
export const UnitSelect = ({ emptyLabel, hasError, ...selectProps }: UnitSelectProps) => {
  const { data, isLoading } = useAcademicUnits();
  return (
    <select {...selectProps} disabled={isLoading || selectProps.disabled} className={inputClass(hasError)}>
      <option value="">{emptyLabel}</option>
      {data?.ordered.map((unit) => (
        <option key={unit.id} value={unit.id}>
          {INDENT.repeat(unit.depth)}
          {unit.typeLabel}: {unit.name}
        </option>
      ))}
    </select>
  );
};
