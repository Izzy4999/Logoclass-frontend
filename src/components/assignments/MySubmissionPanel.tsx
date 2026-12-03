import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { useMySubmission } from "@/hooks/useMyAssignments";
import { ASSIGNMENT_LOAD_FALLBACK } from "@/lib/assignments";
import { formatDateTime } from "@/lib/utils";

import { MySubmissionBadge } from "./MySubmissionBadge";
import { SubmitWorkForm } from "./SubmitWorkForm";

interface MySubmissionPanelProps {
  assignmentId: string;
  totalMarks: number | null;
}

/** The student's own submission, grade and feedback, or the form to submit. */
export const MySubmissionPanel = ({ assignmentId, totalMarks }: MySubmissionPanelProps) => {
  const submission = useMySubmission(assignmentId);

  return (
    <section className="rounded-lg border p-6" aria-labelledby="my-work-heading">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="my-work-heading" className="text-lg font-semibold">My work</h2>
        {submission.isSuccess && <MySubmissionBadge submission={submission.data} totalMarks={totalMarks} />}
      </div>

      {submission.isLoading && <LoadingSpinner />}
      {submission.isError && (
        <QueryErrorPanel
          title="Could not load your submission"
          error={submission.error}
          onRetry={() => void submission.refetch()}
          fallback={ASSIGNMENT_LOAD_FALLBACK}
        />
      )}
      {submission.isSuccess && !submission.data && <SubmitWorkForm assignmentId={assignmentId} />}
      {submission.data && (
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Submitted</dt>
            <dd>{formatDateTime(submission.data.submittedAt)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Files</dt>
            {submission.data.fileUrls.map((url) => (
              <dd key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="break-all text-primary hover:underline">{url}</a>
              </dd>
            ))}
          </div>
          {submission.data.feedback && (
            <div>
              <dt className="text-muted-foreground">Teacher feedback</dt>
              <dd className="whitespace-pre-line">{submission.data.feedback}</dd>
            </div>
          )}
        </dl>
      )}
    </section>
  );
};
