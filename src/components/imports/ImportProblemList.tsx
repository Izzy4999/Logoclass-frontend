import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { saveBlob } from "@/lib/download";
import { CSV_MIME, reportFileName } from "@/lib/imports";
import type { ImportKind, ImportProblem } from "@/types/import";

const ROW_HEIGHT = 44;
const OVERSCAN = 8;
const LIST_MAX_HEIGHT = "max-h-[420px]";

interface ImportProblemListProps {
  kind: ImportKind;
  problems: ImportProblem[];
  /** Built by the server with spreadsheet formulas already neutralised. */
  reportCsv: string;
}

export const ImportProblemList = ({ kind, problems, reportCsv }: ImportProblemListProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: problems.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: OVERSCAN,
  });
  const lines = new Set(problems.map((p) => p.line)).size;

  return (
    <Panel>
      <PanelHeader
        title={`${problems.length.toLocaleString()} problem${problems.length === 1 ? "" : "s"} on ${lines.toLocaleString()} row${lines === 1 ? "" : "s"}`}
        description="Fix these in your spreadsheet and check the file again. Nothing is imported while any remain."
        action={
          <Button variant="secondary" size="sm" onClick={() => saveBlob(new Blob([reportCsv], { type: CSV_MIME }), reportFileName(kind))}>
            <Download aria-hidden="true" /> Report
          </Button>
        }
      />
      <div className="mt-4 grid grid-cols-[72px_160px_1fr] border-y border-border bg-muted/60 px-4 py-2 text-[13px] font-medium text-muted-foreground">
        <span>Line</span>
        <span>Column</span>
        <span>Problem</span>
      </div>
      <div ref={scrollRef} className={`${LIST_MAX_HEIGHT} overflow-y-auto`} role="list" aria-label="Problems by line">
        <div className="relative w-full" style={{ height: virtualizer.getTotalSize() }}>
          {virtualizer.getVirtualItems().map((item) => {
            const problem = problems[item.index];
            return (
              <div
                key={item.key}
                role="listitem"
                className="absolute left-0 top-0 grid w-full grid-cols-[72px_160px_1fr] items-center border-b border-border px-4 text-sm"
                style={{ height: item.size, transform: `translateY(${item.start}px)` }}
              >
                <span className="tabular-nums text-muted-foreground">{problem.line}</span>
                <code className="truncate text-[13px] font-medium">{problem.field}</code>
                <span className="truncate" title={problem.message}>{problem.message}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
};
