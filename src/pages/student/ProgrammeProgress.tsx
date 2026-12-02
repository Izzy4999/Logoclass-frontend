import { useParams } from "react-router-dom";

import { CertificateCard } from "@/components/academy/CertificateCard";
import { LearnerModuleCard } from "@/components/academy/LearnerModuleCard";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyProgramme, useProgrammeActions } from "@/hooks/useMyProgramme";
import { apiErrorMessage } from "@/lib/api-error";
import { DELIVERY_MODE_LABEL } from "@/lib/academy";
import { SECONDARY_BUTTON } from "@/lib/form-styles";
import { formatDate } from "@/lib/utils";
import type { LearnerProgramme } from "@/types/academy";

const ACCESS_TEXT: Record<LearnerProgramme["access"], string> = {
  NOT_STARTED: "Starts",
  OPEN: "Access until",
  ENDED: "Access ended",
};

const ruleText = ({ rule }: LearnerProgramme["completion"]): string =>
  [
    `${rule.minLessonsPct}% of lessons`,
    rule.minAverageScore !== null && `${rule.minAverageScore}% average quiz score`,
    rule.minAttendancePct !== null && `${rule.minAttendancePct}% attendance`,
  ]
    .filter(Boolean)
    .join(", ");

const ProgrammeProgressPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const programme = useMyProgramme(id);
  const { completeLesson, checkCompletion } = useProgrammeActions(id);
  const data = programme.data;

  return (
    <div className="space-y-5">
      <PageHeader
        title={data?.programme.name ?? "Programme"}
        description={
          data
            ? `${DELIVERY_MODE_LABEL[data.programme.mode]}. ${ACCESS_TEXT[data.access]} ${formatDate(data.access === "NOT_STARTED" ? data.enrolment.startedAt : data.enrolment.accessEndsAt)}.`
            : undefined
        }
        className="mb-0"
      />
      {programme.isLoading && <Skeleton className="h-80 w-full" />}
      {programme.isError && <p className="text-sm text-destructive">{apiErrorMessage(programme.error, "This programme could not be loaded.")}</p>}
      {data && (
        <>
          {data.enrolment.certificate ? (
            <CertificateCard code={data.enrolment.certificate.code} title={`Certificate: ${data.programme.name}`} issuedAt={data.enrolment.certificate.issuedAt} />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <p className="text-muted-foreground">
                To finish: {ruleText(data.completion)}. You have {data.completion.lessonsPct}% of lessons
                {data.completion.averageScore !== null && `, a ${data.completion.averageScore}% quiz average`}
                {data.completion.attendancePct !== null && `, ${data.completion.attendancePct}% attendance`}.
              </p>
              <button type="button" className={SECONDARY_BUTTON} disabled={checkCompletion.isPending} onClick={() => checkCompletion.mutate()}>
                Check completion
              </button>
            </div>
          )}
          {data.modules.map((module, i) => (
            <LearnerModuleCard
              key={module.id}
              module={module}
              position={i + 1}
              canComplete={data.access === "OPEN"}
              pendingLessonId={completeLesson.isPending ? completeLesson.variables : undefined}
              onComplete={completeLesson.mutate}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default ProgrammeProgressPage;
