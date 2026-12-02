import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { VirtualRows } from "@/components/exams/VirtualRows";
import { attemptIntegrityPath } from "@/lib/exam-monitoring";
import { formatDateTime } from "@/lib/utils";
import type { ExamAttemptRow } from "@/types/exam";

const COLUMNS = "grid grid-cols-[1fr_120px_160px_110px] gap-3";
const LIST_MAX_HEIGHT = "max-h-[560px]";

const statusLabel: Record<ExamAttemptRow["status"], string> = {
  IN_PROGRESS: "In progress",
  SUBMITTED: "Submitted",
  GRADING: "Grading",
  GRADED: "Graded",
};

export const ExamAttemptList = ({ examId, attempts }: { examId: string; attempts: ExamAttemptRow[] }) => {
  return (
    <Panel className="overflow-hidden">
      <div className={`${COLUMNS} border-b border-border bg-muted/60 px-5 py-2 text-[13px] font-medium text-muted-foreground`}>
        <span>Student</span>
        <span>Status</span>
        <span>Started</span>
        <span className="text-right">Signals</span>
      </div>
      <VirtualRows
        count={attempts.length}
        label="Attempts"
        className={LIST_MAX_HEIGHT}
        renderRow={(index, style) => {
          const attempt = attempts[index];
          return (
            <Link
              key={attempt.id}
              role="listitem"
              to={attemptIntegrityPath(examId, attempt.id)}
              className={`${COLUMNS} absolute left-0 top-0 w-full items-center border-b border-border px-5 text-sm transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none`}
              style={style}
            >
              <span className="truncate font-medium">
                {attempt.student.firstName} {attempt.student.lastName}
              </span>
              <span className="text-muted-foreground">{statusLabel[attempt.status]}</span>
              <span className="tabular-nums text-muted-foreground">{formatDateTime(attempt.startedAt)}</span>
              <span className="text-right">
                <Badge tone={attempt.violationCount > 0 ? "warning" : "neutral"}>{attempt.violationCount}</Badge>
              </span>
            </Link>
          );
        }}
      />
    </Panel>
  );
};
