import { Search, X } from "lucide-react";

import { USER_STATUS_FILTER, toStatusFilter } from "@/lib/users";
import type { Role } from "@/types/role";
import type { UserStatusFilter } from "@/types/user";

interface UserFiltersProps {
  search: string;
  roleId: string;
  status: UserStatusFilter;
  roles: Role[];
  onSearch: (value: string) => void;
  onRole: (value: string) => void;
  onStatus: (value: UserStatusFilter) => void;
}

const CONTROL =
  "h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground outline-none transition-shadow hover:border-muted-foreground/40 focus:border-ring focus:ring-2 focus:ring-ring/25";

export const UserFilters = ({ search, roleId, status, roles, onSearch, onRole, onStatus }: UserFiltersProps) => (
  <div role="search" className="flex flex-col gap-2 sm:flex-row">
    <label className="relative flex-1 sm:max-w-sm">
      <span className="sr-only">Search users</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search by name or email"
        className={`${CONTROL} w-full pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden`}
      />
      {search && (
        <button
          type="button"
          onClick={() => onSearch("")}
          aria-label="Clear search"
          className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </label>
    <div className="grid grid-cols-2 gap-2 sm:flex">
      <label>
        <span className="sr-only">Filter by role</span>
        <select value={roleId} onChange={(event) => onRole(event.target.value)} className={`${CONTROL} w-full sm:w-44`}>
          <option value="">All roles</option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>{role.name}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter by status</span>
        <select
          value={status}
          onChange={(event) => onStatus(toStatusFilter(event.target.value))}
          className={`${CONTROL} w-full sm:w-36`}
        >
          <option value={USER_STATUS_FILTER.ALL}>Any status</option>
          <option value={USER_STATUS_FILTER.ACTIVE}>Active</option>
          <option value={USER_STATUS_FILTER.INACTIVE}>Deactivated</option>
        </select>
      </label>
    </div>
  </div>
);
