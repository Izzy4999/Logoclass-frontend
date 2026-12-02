import type { ParentAlertChannel, ParentAlertStatus } from "@/types/guardian";

export const PARENT_ALERTS_ROUTE = "/parent-alerts";
export const PARENT_ALERTS_PAGE_SIZE = 20;

export const PARENT_ALERT_QUERY_KEY = {
  list: (page: number, status: ParentAlertStatus | "") => ["parent-alerts", page, status] as const,
};

export const ALERT_CHANNELS = ["SMS", "WHATSAPP", "OFF"] as const satisfies readonly ParentAlertChannel[];

export const ALERT_CHANNEL_LABEL: Record<ParentAlertChannel, string> = {
  SMS: "SMS",
  WHATSAPP: "WhatsApp",
  OFF: "Off",
};

export const ALERT_STATUSES = ["PENDING", "SENT", "FAILED", "SKIPPED"] as const satisfies readonly ParentAlertStatus[];

export const ALERT_STATUS_LABEL: Record<ParentAlertStatus, string> = {
  PENDING: "Queued",
  SENT: "Sent",
  FAILED: "Failed",
  SKIPPED: "Not sent",
};

export const ALERT_STATUS_STYLE: Record<ParentAlertStatus, string> = {
  PENDING: "bg-slate-100 text-slate-700",
  SENT: "bg-emerald-50 text-emerald-700",
  FAILED: "bg-red-50 text-red-700",
  SKIPPED: "bg-amber-50 text-amber-800",
};

/** Plain words for the server's skip reasons. */
export const SKIP_REASON_LABEL: Record<string, string> = {
  OPTED_OUT: "Parent turned alerts off",
  NO_PHONE: "No valid phone number",
  NOT_ABSENT: "Register corrected",
  NO_CREDITS: "No credits left",
  SCHOOL_PAUSED: "School account paused",
  TOO_OLD: "Too late to send",
};
