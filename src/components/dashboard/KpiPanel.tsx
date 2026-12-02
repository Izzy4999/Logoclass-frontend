import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { Skeleton } from "@/components/ui/Skeleton";
import { formatCount } from "@/lib/utils";

interface KpiPanelProps {
  label: string;
  value: number | undefined;
  note: string;
  to: string;
  isLoading: boolean;
  isError: boolean;
}

/** One headline figure, set in the display serif with tabular numerals; the whole panel opens its page. */
export const KpiPanel = ({ label, value, note, to, isLoading, isError }: KpiPanelProps) => (
  <Link
    to={to}
    className="group relative block rounded-panel bg-card p-4 shadow-panel transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:p-5"
  >
    <span className="flex items-center justify-between text-[13px] font-medium text-muted-foreground">
      {label}
      <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
    </span>
    {isLoading ? (
      <Skeleton className="mt-2.5 h-9 w-20" />
    ) : isError ? (
      <span className="mt-2.5 block font-display text-lg font-semibold text-muted-foreground">Unavailable</span>
    ) : (
      <span className="figure mt-1.5 block text-[32px] font-semibold leading-tight sm:text-[40px]">{formatCount(value ?? 0)}</span>
    )}
    <span className="mt-1 block text-[13px] text-muted-foreground">{isError ? "Couldn't load this figure" : note}</span>
  </Link>
);
