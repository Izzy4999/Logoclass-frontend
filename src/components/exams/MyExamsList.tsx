import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useMyExams } from "@/hooks/useMyExams";
import { examRoomPath } from "@/lib/exam-monitoring";
import { formatDateTime } from "@/lib/utils";

/** The student's own exams; a small list (one class's exams), so no virtualisation. */
export const MyExamsList = () => {
  const exams = useMyExams();
  if (exams.isLoading) return <LoadingSpinner />;
  if (exams.isError) return <EmptyState title="Your exams could not be loaded" description="Refresh the page to try again." />;
  if (!exams.data?.length) return <EmptyState icon={FileText} title="No exams yet" description="Exams your teachers invite you to appear here." />;

  return (
    <Panel>
      <ul className="divide-y divide-border">
        {exams.data.map((exam) => {
          const done = exam.attemptStatus !== null && exam.attemptStatus !== "IN_PROGRESS";
          return (
            <li key={exam.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{exam.title}</p>
                <p className="text-sm text-muted-foreground">
                  <span className="tabular-nums">{formatDateTime(exam.scheduledAt)}</span> · {exam.duration} minutes
                </p>
              </div>
              {exam.monitored && <Badge tone="ink">Monitored</Badge>}
              {done ? (
                <Badge tone="success">Submitted</Badge>
              ) : exam.status === "LIVE" ? (
                <Button size="sm" asChild>
                  <Link to={examRoomPath(exam.id)}>{exam.attemptStatus ? "Continue" : "Open"}</Link>
                </Button>
              ) : (
                <Badge>Not open yet</Badge>
              )}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};
