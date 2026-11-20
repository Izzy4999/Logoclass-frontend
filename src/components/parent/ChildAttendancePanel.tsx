import { useState } from "react";
import { CalendarCheck } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { AttendanceBreakdown } from "@/components/parent/AttendanceBreakdown";
import { useChildAttendance, useChildAttendanceSummary } from "@/hooks/useChildAttendance";
import { CARD, SECONDARY_BUTTON } from "@/lib/form-styles";
import { ATTENDANCE_STATUS_LABEL, ATTENDANCE_STATUS_STYLE } from "@/lib/guardians";
import { cn, formatDate } from "@/lib/utils";

interface ChildAttendancePanelProps {
  studentId: string;
}

const FIRST_PAGE = 1;

export const ChildAttendancePanel = ({ studentId }: ChildAttendancePanelProps) => {
  const [page, setPage] = useState(FIRST_PAGE);
  const summary = useChildAttendanceSummary(studentId);
  const records = useChildAttendance(studentId, page);
  const totalPages = records.data?.meta.totalPages ?? 0;

  if (summary.isLoading || records.isLoading) return <Skeleton className="h-72 w-full" />;
  if (summary.isError || records.isError) {
    return <p className="text-sm text-destructive">Attendance could not be loaded. Please try again.</p>;
  }
  if (!summary.data || summary.data.total === 0) {
    return <EmptyState icon={CalendarCheck} title="No attendance yet" description="Days appear here once the school marks the register." />;
  }

  return (
    <div className="space-y-5">
      <section className={`${CARD} p-6`}>
        <AttendanceBreakdown summary={summary.data} />
      </section>
      <section className={`${CARD} overflow-hidden`}>
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Class</th>
              <th className="px-4 py-3 font-medium">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.data?.data.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 tabular-nums">{formatDate(row.date)}</td>
                <td className="px-4 py-3">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", ATTENDANCE_STATUS_STYLE[row.status])}>
                    {ATTENDANCE_STATUS_LABEL[row.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{row.className ?? "Whole day"}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm">
            <span className="text-muted-foreground">Page {page} of {totalPages}</span>
            <div className="flex gap-2">
              <button type="button" className={SECONDARY_BUTTON} disabled={page <= FIRST_PAGE} onClick={() => setPage((p) => p - 1)}>
                Newer
              </button>
              <button type="button" className={SECONDARY_BUTTON} disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                Older
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
