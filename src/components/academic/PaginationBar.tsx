import { ChevronLeft, ChevronRight } from "lucide-react";

import type { PaginationMeta } from "@/types/api";

interface PaginationBarProps {
  meta: PaginationMeta | undefined;
  onPageChange: (page: number) => void;
}

const PAGE_BUTTON = "p-1.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50";

/** Same pager the Users screen uses; hidden when everything fits on one page. */
export const PaginationBar = ({ meta, onPageChange }: PaginationBarProps) => {
  if (!meta || meta.totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
      <span>Page {meta.page} of {meta.totalPages} · {meta.total} in all</span>
      <div className="flex gap-2">
        <button type="button" aria-label="Previous page" disabled={meta.page <= 1} onClick={() => onPageChange(meta.page - 1)} className={PAGE_BUTTON}>
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button type="button" aria-label="Next page" disabled={meta.page >= meta.totalPages} onClick={() => onPageChange(meta.page + 1)} className={PAGE_BUTTON}>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
