import type { UseFormRegisterReturn } from "react-hook-form";

import { inputClass } from "@/lib/form-styles";
import { BRAND_COLOUR_PATTERN } from "@/lib/school-identity";

interface ColourFieldProps {
  id: string;
  label: string;
  hint: string;
  value: string;
  registration: UseFormRegisterReturn;
  error?: string;
  onPick: (colour: string) => void;
}

const PLATFORM_SWATCH = "#16405a";

/** A #rrggbb text field with a native colour swatch beside it. */
export const ColourField = ({ id, label, hint, value, registration, error, onPick }: ColourFieldProps) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-foreground">{label}</label>
    <p className="text-[13px] text-muted-foreground">{hint}</p>
    <div className="mt-1 flex items-center gap-2">
      <input
        type="color"
        aria-label={`${label} swatch`}
        value={BRAND_COLOUR_PATTERN.test(value) ? value : PLATFORM_SWATCH}
        onChange={(event) => onPick(event.target.value)}
        className="mt-1 h-[42px] w-12 flex-shrink-0 cursor-pointer rounded-lg border border-input bg-card p-1"
      />
      <input
        {...registration}
        id={id}
        placeholder="LogosClass colour"
        spellCheck={false}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputClass(Boolean(error))} font-mono`}
      />
    </div>
    {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
  </div>
);
