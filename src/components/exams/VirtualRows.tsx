import { useRef, type CSSProperties, type ReactNode } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

import { INTEGRITY_LIST_OVERSCAN, INTEGRITY_ROW_HEIGHT } from "@/lib/exam-monitoring";

interface VirtualRowsProps {
  count: number;
  label: string;
  className: string;
  renderRow: (index: number, style: CSSProperties) => ReactNode;
}

/** Fixed-height rows rendered only while on screen, for attempt and event lists. */
export const VirtualRows = ({ count, label, className, renderRow }: VirtualRowsProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => INTEGRITY_ROW_HEIGHT,
    overscan: INTEGRITY_LIST_OVERSCAN,
  });
  return (
    <div ref={scrollRef} className={`${className} overflow-y-auto`} role="list" aria-label={label}>
      <div className="relative w-full" style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map((item) =>
          renderRow(item.index, { height: item.size, transform: `translateY(${item.start}px)` }),
        )}
      </div>
    </div>
  );
};
