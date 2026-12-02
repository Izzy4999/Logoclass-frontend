import { ATTENDANCE_STATUS_LABEL } from "@/lib/guardians";
import type { AttendanceStatus } from "@/types/attendance";
import type { ChildAttendanceSummary } from "@/types/guardian";

interface AttendanceBreakdownProps {
  summary: ChildAttendanceSummary;
}

const SEGMENTS: { status: AttendanceStatus; key: keyof ChildAttendanceSummary; color: string }[] = [
  { status: "PRESENT", key: "present", color: "bg-emerald-500" },
  { status: "LATE", key: "late", color: "bg-amber-400" },
  { status: "EXCUSED", key: "excused", color: "bg-sky-400" },
  { status: "ABSENT", key: "absent", color: "bg-red-500" },
];

/** The headline figure, then one bar split by status so the mix reads at a glance. */
export const AttendanceBreakdown = ({ summary }: AttendanceBreakdownProps) => (
  <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
    <div>
      <p className="text-4xl font-semibold tabular-nums tracking-tight">{summary.presentPercent}%</p>
      <p className="text-sm text-muted-foreground">present across {summary.total} marked days</p>
    </div>
    <div className="space-y-3">
      <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        {SEGMENTS.map((segment) => (
          <span
            key={segment.status}
            className={segment.color}
            style={{ width: summary.total > 0 ? `${(summary[segment.key] / summary.total) * 100}%` : "0%" }}
          />
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
        {SEGMENTS.map((segment) => (
          <div key={segment.status} className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${segment.color}`} aria-hidden="true" />
            <dt className="text-muted-foreground">{ATTENDANCE_STATUS_LABEL[segment.status]}</dt>
            <dd className="ml-auto font-medium tabular-nums">{summary[segment.key] ?? 0}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);
