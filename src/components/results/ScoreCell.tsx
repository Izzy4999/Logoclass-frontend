import type { KeyboardEvent } from "react";
import { useFormContext } from "react-hook-form";

import { cellAttributes, moveFocus } from "@/lib/results-grid";
import { cn } from "@/lib/utils";
import type { ScoreGridForm } from "@/schemas/results";

interface ScoreCellProps {
  cell: string;
  row: number;
  column: number;
  label: string;
  readOnly: boolean;
}

export const ScoreCell = ({ cell, row, column, label, readOnly }: ScoreCellProps) => {
  const { register, getFieldState, formState } = useFormContext<ScoreGridForm>();
  const { error, isDirty } = getFieldState(`cells.${cell}`, formState);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (moveFocus(row, column, event.key)) event.preventDefault();
  };

  return (
    <td className="p-1">
      <input
        {...register(`cells.${cell}`)}
        {...cellAttributes(row, column)}
        aria-label={label}
        aria-invalid={Boolean(error)}
        title={error?.message}
        readOnly={readOnly}
        autoComplete="off"
        inputMode="decimal"
        onKeyDown={handleKeyDown}
        className={cn(
          "w-16 rounded-md border px-2 py-1.5 text-right text-sm tabular-nums outline-none transition",
          "focus:border-primary focus:ring-2 focus:ring-primary/30",
          readOnly ? "border-transparent bg-transparent" : "border-slate-200 bg-white",
          isDirty && !error && "border-sky-400 ring-1 ring-sky-400/40",
          error && "border-destructive ring-1 ring-destructive/50",
        )}
      />
    </td>
  );
};
