import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Info } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { IntegrityDevices } from "@/components/exams/IntegrityDevices";
import { IntegrityTimeline } from "@/components/exams/IntegrityTimeline";
import { useAttemptIntegrity } from "@/hooks/useExamAttempts";
import { examAttemptsPath, MONITORING_CAVEAT } from "@/lib/exam-monitoring";
import { formatDateTime } from "@/lib/utils";

const AttemptIntegrityPage = () => {
  const { id = "", attemptId = "" } = useParams<{ id: string; attemptId: string }>();
  const integrity = useAttemptIntegrity(id, attemptId);
  const panel = integrity.data;

  return (
    <div className="space-y-5">
      <Link to={examAttemptsPath(id)} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" aria-hidden="true" /> All attempts
      </Link>
      {integrity.isLoading && <LoadingSpinner />}
      {integrity.isError && <EmptyState title="This attempt could not be loaded" description="It may belong to another exam, or monitoring is switched off for your school." />}
      {panel && (
        <>
          <PageHeader
            title={`${panel.attempt.student.firstName} ${panel.attempt.student.lastName}`}
            description={`Started ${formatDateTime(panel.attempt.startedAt)}${panel.attempt.submittedAt ? ` · submitted ${formatDateTime(panel.attempt.submittedAt)}` : " · still in progress"} · ${panel.violationCount} signal${panel.violationCount === 1 ? "" : "s"}`}
          />
          <aside className="flex gap-3 rounded-lg border border-border bg-muted/60 p-4 text-sm" aria-label="How to read these signals">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
            <p>{MONITORING_CAVEAT}</p>
          </aside>
          <div className="grid gap-5 2xl:grid-cols-[1fr_1.2fr]">
            <IntegrityDevices devices={panel.devices} />
            <IntegrityTimeline events={panel.events} />
          </div>
        </>
      )}
    </div>
  );
};

export default AttemptIntegrityPage;
