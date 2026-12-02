import { Eye, Maximize } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { MONITORING_STUDENT_NOTICE } from "@/lib/exam-monitoring";
import type { MyExam } from "@/types/exam";

interface ExamMonitoringNoticeProps {
  exam: MyExam;
  isStarting: boolean;
  onStart: () => void;
}

/** What is recorded, shown before the clock starts; the student starts only after reading it. */
export const ExamMonitoringNotice = ({ exam, isStarting, onStart }: ExamMonitoringNoticeProps) => (
  <Panel className="mx-auto max-w-2xl pb-6">
    <PanelHeader title={exam.title} description={`${exam.duration} minutes · ${exam.totalMarks} marks`} />
    <div className="px-5 sm:px-6">
      {exam.monitored ? (
        <section aria-labelledby="monitoring-heading" className="mt-5 rounded-lg border border-border bg-muted/50 p-4">
          <h3 id="monitoring-heading" className="flex items-center gap-2 text-sm font-semibold">
            <Eye className="h-4 w-4" aria-hidden="true" /> This exam is monitored
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {MONITORING_STUDENT_NOTICE.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">No camera or microphone is used.</p>
        </section>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">
          The timer is kept by the school's server. When time runs out, your saved answers are submitted.
        </p>
      )}
      <div className="mt-6 flex justify-end">
        <Button size="lg" onClick={onStart} disabled={isStarting}>
          {exam.monitored && <Maximize aria-hidden="true" />}
          {isStarting ? "Starting…" : exam.monitored ? "Enter fullscreen and start" : "Start exam"}
        </Button>
      </div>
    </div>
  </Panel>
);
