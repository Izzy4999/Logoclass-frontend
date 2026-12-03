import { Link, useParams } from "react-router-dom";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { useMyAssignment } from "@/hooks/useMyAssignments";
import { formatDate } from "@/lib/utils";

import { MySubmissionPanel } from "./MySubmissionPanel";

/** One assignment from a student's own classes; the API answers 404 for anything else. */
export const MyAssignmentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const assignment = useMyAssignment(id);

  if (assignment.isLoading) return <LoadingSpinner />;
  if (assignment.isError || !assignment.data) {
    return (
      <div className="max-w-3xl p-6">
        <QueryErrorPanel
          title="Could not open this assignment"
          error={assignment.error}
          onRetry={() => void assignment.refetch()}
          fallback="It may not be published yet, or it is not for your class."
        />
      </div>
    );
  }

  const { data } = assignment;
  return (
    <div className="max-w-3xl p-6">
      <PageHeader
        title={data.title}
        action={<Link to=".." relative="path" className="text-sm text-muted-foreground hover:text-foreground">Back</Link>}
      />
      <div className="mb-6 rounded-lg border p-6">
        <p className="mb-3 text-xs text-muted-foreground">
          {data.class.name}
          {data.dueDate && ` · Due ${formatDate(data.dueDate)}`}
          {data.totalMarks !== null && ` · ${data.totalMarks} marks`}
        </p>
        <p className="whitespace-pre-line text-sm">{data.description ?? "No description."}</p>
      </div>
      <MySubmissionPanel assignmentId={data.id} totalMarks={data.totalMarks} />
    </div>
  );
};
