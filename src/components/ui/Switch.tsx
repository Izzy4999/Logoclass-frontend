import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Id of the element that names the switch. */
  labelledBy: string;
  pending?: boolean;
  disabled?: boolean;
}

export const Switch = ({ checked, onChange, labelledBy, pending = false, disabled = false }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-labelledby={labelledBy}
    disabled={disabled || pending}
    onClick={() => onChange(!checked)}
    className={cn(
      "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50",
      checked ? "bg-primary" : "bg-slate-300",
    )}
  >
    {pending ? (
      <Loader2 className="mx-auto h-3.5 w-3.5 animate-spin text-white" aria-hidden />
    ) : (
      <span
        className={cn(
          "inline-block h-5 w-5 rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-5" : "translate-x-0.5",
        )}
      />
    )}
  </button>
);
