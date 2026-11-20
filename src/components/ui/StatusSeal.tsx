import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type SealState = "sealed" | "pending";

interface StatusSealProps {
  state: SealState;
  /** Read by screen readers, e.g. "Paid" or "Awaiting approval". */
  label: string;
  size?: "sm" | "md";
  className?: string;
}

const SIZE = { sm: "h-6 w-6", md: "h-[30px] w-[30px]" } as const;

/**
 * The embossed foil seal: approved, verified, paid, published.
 * Pending is an empty dashed ring, so state reads by shape, not hue alone.
 */
export const StatusSeal = ({ state, label, size = "md", className }: StatusSealProps) => (
  <span
    role="img"
    aria-label={label}
    title={label}
    className={cn(
      "inline-grid flex-shrink-0 place-items-center rounded-full",
      SIZE[size],
      state === "sealed" ? "foil-seal" : "border-[1.5px] border-dashed border-muted-foreground/60",
      className,
    )}
  >
    {state === "sealed" && <Check className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={3} aria-hidden="true" />}
  </span>
);
