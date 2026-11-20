import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { rolesApi } from "@/api/roles";
import { usersApi } from "@/api/users";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { USER_STATUS_FILTER } from "@/lib/users";
import type { UserStatusFilter } from "@/types/user";

export const USERS_PAGE_SIZE = 20;

/** Filters, pagination and data for the Users list. Changing any filter returns to page 1. */
export const useUsersPage = () => {
  const [search, setSearch] = useState("");
  const [roleId, setRoleId] = useState("");
  const [status, setStatus] = useState<UserStatusFilter>(USER_STATUS_FILTER.ALL);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search.trim());

  const users = useQuery({
    queryKey: ["users", { page, search: debouncedSearch, roleId, status }],
    queryFn: () =>
      usersApi.list({
        page,
        limit: USERS_PAGE_SIZE,
        search: debouncedSearch || undefined,
        roleId: roleId || undefined,
        isActive: status === USER_STATUS_FILTER.ALL ? undefined : status === USER_STATUS_FILTER.ACTIVE,
      }),
    placeholderData: keepPreviousData,
    select: (response) => ({ rows: response.data.data, meta: response.data.meta }),
  });

  const roles = useQuery({
    queryKey: ["roles", { limit: 100 }],
    queryFn: () => rolesApi.list({ limit: 100 }),
    select: (response) => response.data.data,
  });

  const withReset = <T,>(setter: (value: T) => void) => (value: T): void => {
    setter(value);
    setPage(1);
  };

  const hasFilters = Boolean(search.trim() || roleId || status);
  const clearFilters = (): void => {
    setSearch("");
    setRoleId("");
    setStatus(USER_STATUS_FILTER.ALL);
    setPage(1);
  };

  return {
    users,
    roles: roles.data ?? [],
    filters: { search, roleId, status },
    setSearch: withReset(setSearch),
    setRoleId: withReset(setRoleId),
    setStatus: withReset(setStatus),
    hasFilters,
    clearFilters,
    page,
    setPage,
  };
};
