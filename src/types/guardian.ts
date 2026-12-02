import type { AttendanceStatus, AttendanceType } from "./attendance";

export type GuardianRelationship = "MOTHER" | "FATHER" | "GUARDIAN" | "OTHER";
export type GuardianLinkStatus = "PENDING" | "ACTIVE";

/** A school's own record of a guardian; never anything about the parent account or other schools. */
/** How a guardian gets absence alerts; OFF is an opt-out. */
export type ParentAlertChannel = "SMS" | "WHATSAPP" | "OFF";

export type ParentAlertStatus = "PENDING" | "SENT" | "FAILED" | "SKIPPED";

export interface ParentAlert {
  id: string;
  date: string;
  status: ParentAlertStatus;
  channel: ParentAlertChannel | null;
  skipReason: string | null;
  attempts: number;
  sentAt: string | null;
  createdAt: string;
  guardian: { id: string; firstName: string; lastName: string };
  student: { id: string; firstName: string; lastName: string };
}

export interface Guardian {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  relationship: GuardianRelationship;
  status: GuardianLinkStatus;
  alertChannel: ParentAlertChannel;
  confirmedAt: string | null;
  inviteExpiresAt: string | null;
  createdAt: string;
}

export interface GuardianInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  relationship: GuardianRelationship;
}

export type InviteAccount = "NEW" | "EXISTING" | "UNAVAILABLE";

export interface GuardianInvitePreview {
  schoolName: string;
  studentFirstName: string;
  guardianFirstName: string;
  guardianLastName: string;
  email: string;
  account: InviteAccount;
}

export interface AcceptInviteInput {
  token: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface ParentChild {
  studentId: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
  relationship: GuardianRelationship;
  alertChannel: ParentAlertChannel;
  className: string | null;
  school: { id: string; name: string; logo: string | null };
  sections: { results: boolean; fees: boolean; alerts: boolean };
}

export interface ChildAttendanceRow {
  id: string;
  date: string;
  status: AttendanceStatus;
  type: AttendanceType;
  note: string | null;
  className: string | null;
}

export interface ChildAttendanceSummary {
  present: number;
  absent: number;
  late: number;
  excused: number;
  total: number;
  presentPercent: number;
}

export type PortalTab = "attendance" | "results" | "fees";
