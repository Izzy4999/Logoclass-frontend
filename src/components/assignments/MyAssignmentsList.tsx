import { Link } from "react-router-dom";

import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { useMyAssignments } from "@/hooks/useMyAssignments";
import { ASSIGNMENT_LOAD_FALLBACK } from "@/lib/assignments";
import { formatDate } from "@/lib/utils";

import { MySubmissionBadge } from "./MySubmissionBadge";

/** A student's assignments: published work in their own classes, with where they stand on each. */
export const MyAssignmentsList = () => {
  const assignments = useMyAssignments();
  const rows = assignments.data?.data ?? [];

  return (
    <div className="p-6">
      <PageHeader title="Assignments" description="Work set for your classes" />

      {assignments.isLoading && <LoadingSpinner />}
      {assignments.isError && (
        <QueryErrorPanel
          title="Could not load your assignments"
          error={assignments.error}
          onRetry={() => void assignments.refetch()}
          fallback={ASSIGNMENT_LOAD_FALLBACK}
        />
      )}
      {assignments.isSuccess && rows.length === 0 && (
        <EmptyState title="No assignments yet" description="When a teacher publishes work for your class it shows up here." />
      )}

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Title</th>
                <th className="px-4 py-3 text-left font-medium">Class</th>
                <th className="px-4 py-3 text-left font-medium">Due</th>
                <th className="px-4 py-3 text-left font-medium">My work</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((assignment) => (
                <tr key={assignment.id} className="hover:bg-muted/40">
                  <td className="px-4 py-3 font-medium">
                    <Link to={assignment.id} className="hover:text-primary hover:underline">{assignment.title}</Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{assignment.class.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{assignment.dueDate ? formatDate(assignment.dueDate) : "No due date"}</td>
                  <td className="px-4 py-3">
                    <MySubmissionBadge submission={assignment.mySubmission} totalMarks={assignment.totalMarks} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
