import type { AttendanceStatus, AttendanceType } from "./attendance";
import type { PaymentStatus } from "./payment";

export type GuardianRelationship = "MOTHER" | "FATHER" | "GUARDIAN" | "OTHER";
export type GuardianLinkStatus = "PENDING" | "ACTIVE";

/** A school's own record of a guardian; never anything about the parent account or other schools. */
export interface Guardian {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  relationship: GuardianRelationship;
  status: GuardianLinkStatus;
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
  className: string | null;
  school: { id: string; name: string; logo: string | null };
  sections: { results: boolean; fees: boolean };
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

export interface ChildFee {
  id: string;
  fee: {
    id: string;
    name: string;
    category: string;
    academicYear: { id: string; name: string } | null;
    term: { id: string; name: string } | null;
  };
  effectiveAmount: number;
  currency: string;
  dueDate: string | null;
  status: PaymentStatus;
  paidAt: string | null;
}

export type PortalTab = "attendance" | "results" | "fees";
