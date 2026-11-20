import type { ReactNode } from "react";

const INDENT_REM = 1.5;

interface TreeRowProps {
  depth: number;
  title: string;
  typeLabel: string;
  meta?: string;
  actions: ReactNode;
}

/** One row of an indented tree; the left rule shows nesting without boxes inside boxes. */
export const TreeRow = ({ depth, title, typeLabel, meta, actions }: TreeRowProps) => (
  <li
    className="group flex items-center gap-3 py-2.5 pr-3 border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-colors"
    style={{ paddingLeft: `${0.75 + depth * INDENT_REM}rem` }}
  >
    {depth > 0 && <span aria-hidden className="h-5 w-px bg-slate-200 -ml-3" />}
    <span className="text-[11px] font-medium uppercase tracking-wide text-primary/80 bg-primary/5 px-2 py-0.5 rounded">
      {typeLabel}
    </span>
    <span className="font-medium text-sm text-foreground truncate">{title}</span>
    {meta && <span className="text-xs text-muted-foreground truncate">{meta}</span>}
    <span className="ml-auto flex items-center gap-1 opacity-70 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
      {actions}
    </span>
  </li>
);
