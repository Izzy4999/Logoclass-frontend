import type { AttendanceStatus } from "@/types/attendance";
import type { GuardianLinkStatus, GuardianRelationship, PortalTab } from "@/types/guardian";
import type { PaymentStatus } from "@/types/payment";

export const GUARDIAN_QUERY_KEY = {
  forStudent: (studentId: string) => ["guardians", studentId] as const,
  INVITE: ["guardian-invite"] as const,
  CHILDREN: ["parent", "children"] as const,
  attendance: (studentId: string, page: number) => ["parent", "children", studentId, "attendance", page] as const,
  attendanceSummary: (studentId: string) => ["parent", "children", studentId, "attendance-summary"] as const,
  reportCards: (studentId: string) => ["parent", "children", studentId, "report-cards"] as const,
  fees: (studentId: string) => ["parent", "children", studentId, "fees"] as const,
};

export const GUARDIAN_INVITE_ROUTE = "/guardian-invite";

/** Search params that hold the parent portal's selection, so a link or refresh keeps it. */
export const PORTAL_PARAM = { CHILD: "child", TAB: "tab" } as const;

export const PORTAL_TABS: { key: PortalTab; label: string }[] = [
  { key: "attendance", label: "Attendance" },
  { key: "results", label: "Results" },
  { key: "fees", label: "Fees" },
];

export const DEFAULT_PORTAL_TAB: PortalTab = "attendance";

export const ATTENDANCE_PAGE_SIZE = 20;

export const RELATIONSHIP_LABEL: Record<GuardianRelationship, string> = {
  MOTHER: "Mother",
  FATHER: "Father",
  GUARDIAN: "Guardian",
  OTHER: "Other",
};

export const RELATIONSHIPS = ["MOTHER", "FATHER", "GUARDIAN", "OTHER"] as const satisfies readonly GuardianRelationship[];

export const LINK_STATUS_LABEL: Record<GuardianLinkStatus, string> = {
  PENDING: "Awaiting confirmation",
  ACTIVE: "Confirmed",
};

export const LINK_STATUS_STYLE: Record<GuardianLinkStatus, string> = {
  PENDING: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  ACTIVE: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
};

export const ATTENDANCE_STATUS_LABEL: Record<AttendanceStatus, string> = {
  PRESENT: "Present",
  ABSENT: "Absent",
  LATE: "Late",
  EXCUSED: "Excused",
};

export const ATTENDANCE_STATUS_STYLE: Record<AttendanceStatus, string> = {
  PRESENT: "bg-emerald-50 text-emerald-800",
  ABSENT: "bg-red-50 text-red-700",
  LATE: "bg-amber-50 text-amber-800",
  EXCUSED: "bg-sky-50 text-sky-800",
};

export const FEE_STATUS_LABEL: Record<PaymentStatus, string> = {
  PENDING: "Unpaid",
  PAID: "Paid",
  FAILED: "Payment failed",
  REFUNDED: "Refunded",
};

export const FEE_STATUS_STYLE: Record<PaymentStatus, string> = {
  PENDING: "bg-amber-50 text-amber-800",
  PAID: "bg-emerald-50 text-emerald-800",
  FAILED: "bg-red-50 text-red-700",
  REFUNDED: "bg-slate-100 text-slate-700",
};

/** Fee amounts from the fees module are in whole currency units (not kobo). */
export const formatFeeAmount = (amount: number, currency: string): string =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency, minimumFractionDigits: 0 }).format(amount);
