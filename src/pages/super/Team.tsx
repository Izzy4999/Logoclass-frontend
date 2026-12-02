import { useState } from "react";
import { UserPlus } from "lucide-react";

import Modal from "@/components/shared/Modal";
import PageHeader from "@/components/shared/PageHeader";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { InviteStaffForm } from "@/components/super/team/InviteStaffForm";
import { StaffRow } from "@/components/super/team/StaffRow";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { usePlatformStaff } from "@/hooks/usePlatformStaff";

const COLUMNS = ["Person", "Role", "Status", "Since", ""];

const Team = () => {
  const staff = usePlatformStaff();
  const [inviting, setInviting] = useState(false);

  return (
    <div>
      <PageHeader
        title="Team"
        description="Logoclass staff and what each may do. There is always at least one active owner."
        action={<Button onClick={() => setInviting(true)}><UserPlus aria-hidden="true" />Invite</Button>}
      />
      {staff.isError ? (
        <QueryErrorPanel title="We could not load the team." error={staff.error} onRetry={() => staff.refetch()} />
      ) : (
        <Panel className="overflow-x-auto">
          {staff.isPending ? (
            <div className="p-5">{Array.from({ length: 4 }, (_, i) => <RowSkeleton key={i} cols={4} />)}</div>
          ) : (
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  {COLUMNS.map((column) => <th key={column} className="px-5 py-3 font-medium">{column}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {staff.data.map((member) => <StaffRow key={member.id} member={member} />)}
              </tbody>
            </table>
          )}
        </Panel>
      )}
      <Modal open={inviting} onClose={() => setInviting(false)} title="Invite to the team" size="sm">
        <InviteStaffForm onDone={() => setInviting(false)} />
      </Modal>
    </div>
  );
};

export default Team;
