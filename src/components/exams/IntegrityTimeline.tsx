import { Badge } from "@/components/ui/Badge";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { VirtualRows } from "@/components/exams/VirtualRows";
import { EVENT_TIME_FORMAT, EXAM_EVENT_LABEL, VIOLATION_TYPES } from "@/lib/exam-monitoring";
import { formatDate } from "@/lib/utils";
import type { IntegrityEvent } from "@/types/exam";

const LIST_MAX_HEIGHT = "max-h-[480px]";

export const IntegrityTimeline = ({ events }: { events: IntegrityEvent[] }) => {
  return (
    <Panel className="pb-2">
      <PanelHeader title="Timeline" description="Times are the server's, recorded when each signal arrived." />
      <VirtualRows
        count={events.length}
        label="Events"
        className={`${LIST_MAX_HEIGHT} mt-4 border-t border-border`}
        renderRow={(index, style) => {
          const event = events[index];
          const isViolation = VIOLATION_TYPES.has(event.type);
          return (
            <div
              key={event.id}
              role="listitem"
              className="absolute left-0 top-0 grid w-full grid-cols-[120px_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-5 text-sm"
              style={style}
            >
              <span className="tabular-nums text-muted-foreground">{formatDate(event.createdAt, EVENT_TIME_FORMAT)}</span>
              <span className={`truncate ${isViolation ? "font-medium" : "text-muted-foreground"}`}>{EXAM_EVENT_LABEL[event.type]}</span>
              <span className="flex items-center gap-2">
                {event.ip && <code className="text-[13px] text-muted-foreground">{event.ip}</code>}
                {isViolation && <Badge tone="warning">Signal</Badge>}
              </span>
            </div>
          );
        }}
      />
    </Panel>
  );
};
