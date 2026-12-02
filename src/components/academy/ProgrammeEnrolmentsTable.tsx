import { EnrolLearnerForm } from "@/components/academy/EnrolLearnerForm";
import { Skeleton } from "@/components/ui/Skeleton";
import { useProgrammeEnrolments } from "@/hooks/useProgrammeEnrolments";
import { CARD } from "@/lib/form-styles";
import { cn, formatDate } from "@/lib/utils";
import type { DeliveryMode } from "@/types/academy";

export const ProgrammeEnrolmentsTable = ({ unitId, mode }: { unitId: string; mode: DeliveryMode }) => {
  const enrolments = useProgrammeEnrolments(unitId);

  return (
    <section className={cn(CARD, "space-y-4 p-5")} aria-labelledby="enrolments-heading">
      <h2 id="enrolments-heading" className="text-sm font-semibold">Learners</h2>
      <EnrolLearnerForm unitId={unitId} mode={mode} />
      {enrolments.isLoading && <Skeleton className="h-24 w-full" />}
      {enrolments.isError && <p className="text-sm text-destructive">Learners could not be loaded.</p>}
      {enrolments.data &&
        (enrolments.data.length === 0 ? (
          <p className="text-sm text-muted-foreground">No learners yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="py-1.5 font-medium">Learner</th>
                <th className="py-1.5 font-medium">Group</th>
                <th className="py-1.5 font-medium">Access</th>
                <th className="py-1.5 font-medium">Status</th>
                <th className="py-1.5 font-medium">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {enrolments.data.map((e) => (
                <tr key={e.id}>
                  <td className="py-2">{e.student.firstName} {e.student.lastName}</td>
                  <td className="py-2">{e.class?.name ?? "Self-paced"}</td>
                  <td className="py-2 tabular-nums">{formatDate(e.startedAt)} to {formatDate(e.accessEndsAt)}</td>
                  <td className="py-2">{e.status === "COMPLETED" ? "Completed" : e.status === "WITHDRAWN" ? "Withdrawn" : "Active"}</td>
                  <td className="py-2 font-mono text-xs">{e.certificate?.code ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
    </section>
  );
};
