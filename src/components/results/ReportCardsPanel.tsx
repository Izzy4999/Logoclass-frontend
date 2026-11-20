import { useState } from "react";
import { Download, MessageSquareText } from "lucide-react";

import { Skeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/shared/EmptyState";
import { CommentsFormModal } from "@/components/results/CommentsFormModal";
import { useAuth } from "@/hooks/useAuth";
import { useClassOptions } from "@/hooks/useClassOptions";
import { useDownloadReportCards } from "@/hooks/useDownloadReportCards";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useTermReports } from "@/hooks/useTermReports";
import { CARD, ICON_BUTTON } from "@/lib/form-styles";
import { ordinal } from "@/lib/results";
import { cn } from "@/lib/utils";
import type { TermReportSummary } from "@/types/result";

/** Each student's comments, average and position for the class and term; published cards download here. */
export const ReportCardsPanel = () => {
  const { user, can } = useAuth();
  const { classTerm, classId } = useResultsSelection();
  const { data: reports, isLoading, isError } = useTermReports(classTerm);
  const { data: classes } = useClassOptions();
  const { one } = useDownloadReportCards();
  const [editing, setEditing] = useState<TermReportSummary | null>(null);
  const isClassTeacher = classes?.find((c) => c.id === classId)?.teacher?.id === user?.id;
  const canWriteTeacherComment = isClassTeacher || can("MANAGE_RESULTS");

  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (isError) return <p className="text-sm text-destructive">The report cards could not be loaded.</p>;
  if (!reports || reports.length === 0) {
    return <EmptyState title="No students on this class list" description="Enrol students in the class for this year to see their report cards." />;
  }

  return (
    <div className={cn(CARD, "overflow-hidden")}>
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-2.5 text-left font-medium">Student</th>
            <th className="px-4 py-2.5 text-right font-medium">Average</th>
            <th className="px-4 py-2.5 text-right font-medium">Position</th>
            <th className="px-4 py-2.5 text-left font-medium">Comments</th>
            <th className="px-4 py-2.5" aria-label="Actions" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {reports.map((r) => {
            const name = `${r.lastName} ${r.firstName}`;
            const commented = [r.teacherComment, r.principalComment].filter(Boolean).length;
            return (
              <tr key={r.studentId} className="hover:bg-accent/40">
                <td className="px-4 py-2.5 font-medium">{name}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{r.average ?? "0.00"}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{r.position ? ordinal(r.position) : 0}</td>
                <td className="px-4 py-2.5 text-muted-foreground">{commented} of 2</td>
                <td className="px-4 py-2.5 text-right whitespace-nowrap">
                  {!r.publishedAt && (
                    <button type="button" className={ICON_BUTTON} aria-label={`Comments for ${name}`} onClick={() => setEditing(r)}>
                      <MessageSquareText className="h-4 w-4" />
                    </button>
                  )}
                  {r.publishedAt && r.reportId && (
                    <button
                      type="button"
                      className={ICON_BUTTON}
                      aria-label={`Download the report card for ${name}`}
                      disabled={one.isPending}
                      onClick={() => one.mutate({ reportId: r.reportId!, fileName: `${name} report card.pdf` })}
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <CommentsFormModal report={editing} canWriteTeacherComment={canWriteTeacherComment} onClose={() => setEditing(null)} />
    </div>
  );
};
