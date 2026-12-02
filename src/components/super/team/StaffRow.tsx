import { useState } from "react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { useUpdateStaff } from "@/hooks/usePlatformStaff";
import { inputClass } from "@/lib/form-styles";
import { PLATFORM_ROLE_LABELS, PLATFORM_ROLES } from "@/lib/platform";
import { formatDate } from "@/lib/utils";
import type { PlatformRole, StaffMember } from "@/types/platform";

/** One staff member: a role change applies at once; deactivation asks first because it signs them out everywhere. */
export const StaffRow = ({ member }: { member: StaffMember }) => {
  const { user } = useAuth();
  const update = useUpdateStaff();
  const [confirming, setConfirming] = useState(false);
  const name = `${member.firstName} ${member.lastName}`;

  return (
    <tr className={member.isActive ? "" : "text-muted-foreground"}>
      <td className="px-5 py-3">
        <span className="font-medium text-foreground">{name}</span>
        {user?.id === member.id && <Badge tone="ink" className="ml-2">You</Badge>}
        <span className="block text-xs text-muted-foreground">{member.email}</span>
      </td>
      <td className="px-5 py-3">
        <label className="sr-only" htmlFor={`role-${member.id}`}>Role for {name}</label>
        <select
          id={`role-${member.id}`}
          value={member.platformRole}
          disabled={update.isPending || !member.isActive}
          onChange={(event) => update.mutate({ id: member.id, input: { platformRole: event.target.value as PlatformRole } })}
          className={inputClass(false)}
        >
          {PLATFORM_ROLES.map((role) => <option key={role} value={role}>{PLATFORM_ROLE_LABELS[role]}</option>)}
        </select>
      </td>
      <td className="px-5 py-3">{member.isActive ? <Badge tone="success">Active</Badge> : <Badge>Deactivated</Badge>}</td>
      <td className="px-5 py-3 text-muted-foreground">{formatDate(member.createdAt)}</td>
      <td className="px-5 py-3 text-right">
        {member.isActive ? (
          <Button size="sm" variant="ghost" disabled={update.isPending} onClick={() => setConfirming(true)}>Deactivate</Button>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            disabled={update.isPending}
            onClick={() => update.mutate({ id: member.id, input: { isActive: true } })}
          >
            Reactivate
          </Button>
        )}
        <ConfirmDialog
          open={confirming}
          onClose={() => setConfirming(false)}
          onConfirm={() => update.mutate({ id: member.id, input: { isActive: false } }, { onSettled: () => setConfirming(false) })}
          title={`Deactivate ${name}?`}
          message="They are signed out everywhere and cannot sign in until you reactivate them."
          confirmLabel="Deactivate"
          loading={update.isPending}
        />
      </td>
    </tr>
  );
};
