import { useState } from "react";
import { BellRing } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useParentAlerts } from "@/hooks/useParentAlerts";
import { CARD, SECONDARY_BUTTON } from "@/lib/form-styles";
import {
  ALERT_CHANNEL_LABEL,
  ALERT_STATUS_LABEL,
  ALERT_STATUS_STYLE,
  ALERT_STATUSES,
  SKIP_REASON_LABEL,
} from "@/lib/parent-alerts";
import { cn, formatDate, formatDateTime } from "@/lib/utils";
import type { ParentAlert, ParentAlertStatus } from "@/types/guardian";

const FIRST_PAGE = 1;

const isStatus = (value: string): value is ParentAlertStatus =>
  (ALERT_STATUSES as readonly string[]).includes(value);

const detailOf = (alert: ParentAlert): string => {
  if (alert.status === "SENT" && alert.sentAt) return `${formatDateTime(alert.sentAt)}`;
  if (alert.status === "SKIPPED") return SKIP_REASON_LABEL[alert.skipReason ?? ""] ?? "Not sent";
  if (alert.status === "FAILED") return `Gateway refused after ${alert.attempts} tries`;
  return alert.attempts > 0 ? `Retrying (${alert.attempts} tries so far)` : "Waiting to send";
};

const ParentAlerts = () => {
  const [page, setPage] = useState(FIRST_PAGE);
  const [status, setStatus] = useState<ParentAlertStatus | "">("");
  const alerts = useParentAlerts(page, status);
  const totalPages = alerts.data?.meta.totalPages ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Parent alerts"
        description="SMS and WhatsApp messages sent to parents when a pupil is marked absent. Each message uses school credits."
      />

      <div className="flex items-center gap-2">
        <label htmlFor="alert-status" className="text-sm text-muted-foreground">Show</label>
        <select
          id="alert-status"
          value={status}
          onChange={(event) => {
            const next = event.target.value;
            setStatus(isStatus(next) ? next : "");
            setPage(FIRST_PAGE);
          }}
          className="rounded-lg border border-input bg-card px-2 py-1.5 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/25"
        >
          <option value="">All alerts</option>
          {ALERT_STATUSES.map((value) => (
            <option key={value} value={value}>{ALERT_STATUS_LABEL[value]}</option>
          ))}
        </select>
      </div>

      {alerts.isLoading && <Skeleton className="h-72 w-full" />}
      {alerts.isError && <p className="text-sm text-destructive">Alerts could not be loaded. Please try again.</p>}
      {alerts.data?.data.length === 0 && (
        <EmptyState icon={BellRing} title="No alerts yet" description="An alert is queued when a pupil with a guardian's phone number is marked absent." />
      )}
      {alerts.data && alerts.data.data.length > 0 && (
        <section className={`${CARD} overflow-x-auto`}>
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Absent on</th>
                <th className="px-4 py-3 font-medium">Pupil</th>
                <th className="px-4 py-3 font-medium">Guardian</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Channel</th>
                <th className="px-4 py-3 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {alerts.data.data.map((alert) => (
                <tr key={alert.id}>
                  <td className="px-4 py-3 tabular-nums">{formatDate(alert.date)}</td>
                  <td className="px-4 py-3">{alert.student.firstName} {alert.student.lastName}</td>
                  <td className="px-4 py-3">{alert.guardian.firstName} {alert.guardian.lastName}</td>
                  <td className="px-4 py-3">
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", ALERT_STATUS_STYLE[alert.status])}>
                      {ALERT_STATUS_LABEL[alert.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{alert.channel ? ALERT_CHANNEL_LABEL[alert.channel] : ""}</td>
                  <td className="px-4 py-3 text-muted-foreground">{detailOf(alert)}</td>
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
      )}
    </div>
  );
};

export default ParentAlerts;
