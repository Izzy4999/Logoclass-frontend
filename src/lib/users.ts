import type { UserAction } from "@/hooks/useUserActions";
import type { User, UserStatusFilter } from "@/types/user";

// Matched case-insensitively by GET /users?roleName=
export const USER_ROLE_NAME = { STUDENT: "Student", TEACHER: "Teacher" } as const;

export const USER_STATUS_FILTER = { ALL: "", ACTIVE: "active", INACTIVE: "inactive" } as const satisfies Record<string, UserStatusFilter>;

const STATUS_VALUES: readonly string[] = Object.values(USER_STATUS_FILTER);

export const toStatusFilter = (value: string): UserStatusFilter =>
  STATUS_VALUES.includes(value) ? (value as UserStatusFilter) : USER_STATUS_FILTER.ALL;

interface ActionCopy {
  title: string;
  confirmLabel: string;
  message: string;
}

export const userActionCopy = (type: UserAction, user: User): ActionCopy => {
  const name = `${user.firstName} ${user.lastName}`;
  switch (type) {
    case "delete":
      return { title: "Delete user", confirmLabel: "Delete", message: `Permanently delete ${name}? This cannot be undone.` };
    case "deactivate":
      return { title: "Deactivate user", confirmLabel: "Deactivate", message: `Deactivate ${name}? They won't be able to sign in until reactivated.` };
    case "activate":
      return { title: "Reactivate user", confirmLabel: "Reactivate", message: `Let ${name} sign in again?` };
    case "reset":
      return { title: "Reset password", confirmLabel: "Send reset", message: `Email a password reset to ${user.email}?` };
  }
};
