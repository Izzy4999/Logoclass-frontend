import { cn } from "@/lib/utils";

/** Class names the existing admin forms use, shared so new forms match them exactly. */
export const inputClass = (hasError?: boolean): string =>
  cn(
    "mt-1 w-full px-3 py-2.5 text-sm border rounded-lg outline-none bg-card text-foreground placeholder:text-muted-foreground/80 focus:ring-2 focus:ring-ring/25 focus:border-ring",
    hasError ? "border-destructive" : "border-input hover:border-muted-foreground/40",
  );

export const PRIMARY_BUTTON =
  "inline-flex items-center gap-1.5 px-3 py-2 text-sm bg-primary text-primary-foreground font-semibold rounded-lg shadow-button hover:bg-primary/90 active:scale-[0.98] transition disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const SECONDARY_BUTTON =
  "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-input bg-card rounded-lg text-foreground hover:bg-accent active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const ICON_BUTTON =
  "p-1.5 rounded text-muted-foreground hover:bg-accent hover:text-foreground transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const DANGER_ICON_BUTTON =
  "p-1.5 rounded text-muted-foreground hover:text-destructive focus-visible:text-destructive hover:bg-destructive/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40";

export const CARD = "bg-card text-card-foreground rounded-panel shadow-panel";
