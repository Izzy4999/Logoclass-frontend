import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, SearchX, Users as UsersIcon } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { CreateUserModal } from "@/components/users/CreateUserModal";
import { UserFilters } from "@/components/users/UserFilters";
import { UsersTable } from "@/components/users/UsersTable";
import { useUserActions } from "@/hooks/useUserActions";
import { useUsersPage } from "@/hooks/useUsersPage";
import { userActionCopy } from "@/lib/users";
import { formatCount } from "@/lib/utils";

const SKELETON_ROWS = 6;

const Users = () => {
  const { users, roles, filters, setSearch, setRoleId, setStatus, hasFilters, clearFilters, page, setPage } = useUsersPage();
  const { create, pending, setPending, confirmPending, isActionPending } = useUserActions();
  const [createOpen, setCreateOpen] = useState(false);
  const rows = users.data?.rows ?? [];
  const meta = users.data?.meta;
  const copy = pending ? userActionCopy(pending.type, pending.user) : null;

  return (
    <div>
      <div className="mb-6 flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.015em]">Users</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {meta ? `${formatCount(meta.total)} ${meta.total === 1 ? "person" : "people"} with an account at your school` : "Everyone with an account at your school"}
          </p>
        </div>
        <Button className="flex-shrink-0" onClick={() => setCreateOpen(true)}>
          <Plus aria-hidden="true" /> Add user
        </Button>
      </div>

      <UserFilters
        search={filters.search}
        roleId={filters.roleId}
        status={filters.status}
        roles={roles}
        onSearch={setSearch}
        onRole={setRoleId}
        onStatus={setStatus}
      />

      <Panel className="mt-4 overflow-hidden">
        {users.isLoading && (
          <div aria-busy="true" aria-label="Loading users" className="py-2">
            {Array.from({ length: SKELETON_ROWS }, (_, i) => <RowSkeleton key={i} cols={4} />)}
          </div>
        )}
        {users.isError && (
          <EmptyState
            title="Users couldn't load"
            description="Check your connection, then try again."
            action={<Button variant="secondary" size="sm" onClick={() => users.refetch()}>Try again</Button>}
          />
        )}
        {users.isSuccess && rows.length === 0 && hasFilters && (
          <EmptyState
            icon={SearchX}
            title="No one matches these filters"
            description="Try a different name or email, or clear the filters to see everyone."
            action={<Button variant="secondary" size="sm" onClick={clearFilters}>Clear filters</Button>}
          />
        )}
        {users.isSuccess && rows.length === 0 && !hasFilters && (
          <EmptyState
            icon={UsersIcon}
            title="No users yet"
            description="Add staff, students and parents so they can sign in."
            action={<Button size="sm" onClick={() => setCreateOpen(true)}><Plus aria-hidden="true" /> Add user</Button>}
          />
        )}
        {rows.length > 0 && <UsersTable users={rows} isRefreshing={users.isPlaceholderData} onAction={(type, user) => setPending({ type, user })} />}
      </Panel>

      {meta && meta.totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <span className="tabular-nums">Page {meta.page} of {meta.totalPages}</span>
          <div className="flex gap-2">
            <Button variant="secondary" size="icon" aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="icon" aria-label="Next page" disabled={page >= meta.totalPages} onClick={() => setPage(page + 1)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </nav>
      )}

      <CreateUserModal
        open={createOpen}
        roles={roles}
        isSaving={create.isPending}
        onClose={() => setCreateOpen(false)}
        onSubmit={(values, done) => create.mutate(values, { onSuccess: done })}
      />

      <ConfirmDialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        onConfirm={confirmPending}
        loading={isActionPending}
        variant={pending?.type === "delete" ? "danger" : "warning"}
        title={copy?.title ?? ""}
        confirmLabel={copy?.confirmLabel ?? ""}
        message={copy?.message ?? ""}
      />
    </div>
  );
};

export default Users;
