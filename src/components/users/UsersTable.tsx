import { Link } from "react-router-dom";
import { KeyRound, Trash2, UserCheck, UserX } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import type { UserAction } from "@/hooks/useUserActions";
import { ICON_BUTTON, DANGER_ICON_BUTTON } from "@/lib/form-styles";
import { cn, formatDate, getInitials } from "@/lib/utils";
import type { User } from "@/types/user";

interface UsersTableProps {
  users: User[];
  isRefreshing: boolean;
  onAction: (type: UserAction, user: User) => void;
}

const JOINED_FORMAT = "d MMM yyyy";
const HEAD = "px-4 py-3 text-left text-xs font-medium text-muted-foreground first:pl-5 sm:first:pl-6";
const CELL = "px-4 py-3 first:pl-5 sm:first:pl-6";

export const UsersTable = ({ users, isRefreshing, onAction }: UsersTableProps) => (
  <table className="w-full text-sm">
    <thead className="border-b border-border">
      <tr>
        <th scope="col" className={HEAD}>Name</th>
        <th scope="col" className={cn(HEAD, "hidden md:table-cell")}>Email</th>
        <th scope="col" className={cn(HEAD, "hidden sm:table-cell")}>Role</th>
        <th scope="col" className={cn(HEAD, "hidden sm:table-cell")}>Status</th>
        <th scope="col" className={cn(HEAD, "hidden lg:table-cell")}>Joined</th>
        <th scope="col" className={cn(HEAD, "pr-5 text-right sm:pr-6")}><span className="sr-only">Actions</span></th>
      </tr>
    </thead>
    <tbody className={cn("transition-opacity duration-200", isRefreshing && "opacity-60")}>
      {users.map((user) => (
        <tr key={user.id} className="border-b border-border transition-colors last:border-0 hover:bg-accent/50">
          <td className={cn(CELL, "w-full max-w-0 sm:w-auto sm:max-w-none")}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                {getInitials(user.firstName, user.lastName)}
              </span>
              <div className="min-w-0">
                <Link to={`/users/${user.id}`} className="block truncate font-medium underline-offset-4 hover:text-primary hover:underline">
                  {user.firstName} {user.lastName}
                </Link>
                <span className="block truncate text-xs text-muted-foreground md:hidden">{user.email}</span>
                {!user.isActive && <span className="mt-1 block sm:hidden"><Badge tone="neutral" dot="hollow">Deactivated</Badge></span>}
              </div>
            </div>
          </td>
          <td className={cn(CELL, "hidden text-muted-foreground md:table-cell")}>{user.email}</td>
          <td className={cn(CELL, "hidden sm:table-cell")}>
            {user.role ? <Badge tone="ink">{user.role.name}</Badge> : <span className="text-muted-foreground">No role</span>}
          </td>
          <td className={cn(CELL, "hidden sm:table-cell")}>
            {user.isActive ? (
              <Badge tone="success" dot="filled">Active</Badge>
            ) : (
              <Badge tone="neutral" dot="hollow">Deactivated</Badge>
            )}
          </td>
          <td className={cn(CELL, "hidden tabular-nums text-muted-foreground lg:table-cell")}>{formatDate(user.createdAt, JOINED_FORMAT)}</td>
          <td className={cn(CELL, "pr-5 sm:pr-6")}>
            <div className="flex items-center justify-end gap-0.5">
              {user.isActive ? (
                <button type="button" title="Deactivate" aria-label={`Deactivate ${user.firstName}`} onClick={() => onAction("deactivate", user)} className={ICON_BUTTON}>
                  <UserX className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button type="button" title="Reactivate" aria-label={`Reactivate ${user.firstName}`} onClick={() => onAction("activate", user)} className={ICON_BUTTON}>
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button type="button" title="Reset password" aria-label={`Reset password for ${user.firstName}`} onClick={() => onAction("reset", user)} className={ICON_BUTTON}>
                <KeyRound className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" title="Delete" aria-label={`Delete ${user.firstName}`} onClick={() => onAction("delete", user)} className={DANGER_ICON_BUTTON}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
