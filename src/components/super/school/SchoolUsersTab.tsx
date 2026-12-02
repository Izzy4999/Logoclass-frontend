import { useState } from "react";
import { Search } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { Badge } from "@/components/ui/Badge";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { usePlatformSchoolUsers } from "@/hooks/usePlatformSchoolUsers";
import { formatDate } from "@/lib/utils";

/** Read-only for every platform role: the school's users, searchable by name or email. */
export const SchoolUsersTab = ({ tenantId }: { tenantId: string }) => {
  const [search, setSearch] = useState("");
  const users = usePlatformSchoolUsers(tenantId, search);

  if (users.isError) return <QueryErrorPanel title="We could not load users." error={users.error} onRetry={() => users.refetch()} />;

  return (
    <div>
      <label className="mb-3 flex h-10 max-w-sm items-center gap-2 rounded-lg border border-input bg-card px-3 text-sm">
        <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Search users</span>
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or email" className="w-full bg-transparent outline-none" />
      </label>
      {users.isPending ? (
        Array.from({ length: 5 }, (_, i) => <RowSkeleton key={i} cols={4} />)
      ) : users.data.rows.length === 0 ? (
        <EmptyState title={search ? "No match" : "No users yet"} description={search ? "Try a different name or email." : "The school admin has not added anyone."} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="py-2.5 pr-4 font-medium">Name</th>
                <th className="py-2.5 pr-4 font-medium">Role</th>
                <th className="py-2.5 pr-4 font-medium">Email or admission no.</th>
                <th className="py-2.5 pr-4 font-medium">Status</th>
                <th className="py-2.5 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.data.rows.map((user) => (
                <tr key={user.id}>
                  <td className="py-2.5 pr-4 font-medium">{user.firstName} {user.lastName}</td>
                  <td className="py-2.5 pr-4">{user.role?.name ?? "No role"}</td>
                  <td className="py-2.5 pr-4 text-muted-foreground">{user.admissionNumber ?? user.email}</td>
                  <td className="py-2.5 pr-4">{user.isActive ? <Badge tone="success">Active</Badge> : <Badge>Inactive</Badge>}</td>
                  <td className="py-2.5 text-muted-foreground">{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.data.total > users.data.rows.length && (
            <p className="mt-3 text-xs text-muted-foreground">Showing {users.data.rows.length} of {users.data.total}. Search to narrow it down.</p>
          )}
        </div>
      )}
    </div>
  );
};
