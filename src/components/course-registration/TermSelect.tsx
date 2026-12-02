import { inputClass } from "@/lib/form-styles";
import type { Term } from "@/types/class";

interface TermSelectProps {
  terms: Term[];
  value: string;
  onChange: (termId: string) => void;
}

export const TermSelect = ({ terms, value, onChange }: TermSelectProps) => (
  <select aria-label="Semester" value={value} onChange={(event) => onChange(event.target.value)} className={`${inputClass()} mt-0 w-auto`}>
    {terms.map((term) => (
      <option key={term.id} value={term.id}>{term.name}</option>
    ))}
  </select>
);
