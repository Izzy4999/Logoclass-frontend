import { cn } from "@/lib/utils";

/** Class names the existing admin forms use, shared so new forms match them exactly. */
export const inputClass = (hasError?: boolean): string =>
  cn(
    "mt-1 w-full px-3 py-2 text-sm border rounded-lg outline-none bg-white focus:ring-2 focus:ring-primary/30 focus:border-primary",
    hasError ? "border-destructive" : "border-slate-200",
  );

export const PRIMARY_BUTTON =
  "inline-flex items-center gap-1.5 px-3 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 active:scale-[0.98] transition disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const SECONDARY_BUTTON =
  "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-muted-foreground hover:bg-slate-50 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const ICON_BUTTON =
  "p-1.5 rounded text-muted-foreground hover:bg-slate-100 hover:text-foreground transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const DANGER_ICON_BUTTON =
  "p-1.5 rounded text-red-500 hover:bg-red-50 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300";

export const CARD = "bg-white rounded-xl border border-slate-200 shadow-sm";
