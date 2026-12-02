import { useState } from "react";
import { Ban, CheckCircle2, RotateCcw, ShieldOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { RoleLockNote } from "@/components/super/RoleLockNote";
import { Button } from "@/components/ui/Button";
import { usePlatformRole } from "@/hooks/usePlatformRole";
import { useSchoolStatus } from "@/hooks/useSchoolStatus";
import type { TenantStatus } from "@/types/tenant";

interface StatusAction {
  label: string;
  icon: LucideIcon;
  next: TenantStatus;
  /** Signing everyone out needs a second look; approving or restoring does not. */
  confirm?: string;
}

const ACTIONS: Record<TenantStatus, StatusAction[]> = {
  PENDING: [{ label: "Approve school", icon: CheckCircle2, next: "ACTIVE" }],
  ACTIVE: [
    { label: "Suspend", icon: Ban, next: "SUSPENDED", confirm: "Every user is signed out and cannot sign in until you restore the school. Data is kept." },
    { label: "Disable", icon: ShieldOff, next: "DISABLED", confirm: "The school is closed to everyone until you reactivate it. Data is kept." },
  ],
  SUSPENDED: [{ label: "Restore", icon: RotateCcw, next: "ACTIVE" }],
  DISABLED: [{ label: "Reactivate", icon: RotateCcw, next: "ACTIVE" }],
};

export const SchoolStatusActions = ({ tenantId, name, status }: { tenantId: string; name: string; status: TenantStatus }) => {
  const { can } = usePlatformRole();
  const mutation = useSchoolStatus();
  const [pending, setPending] = useState<StatusAction | null>(null);
  const run = (action: StatusAction): void => mutation.mutate({ tenantId, status: action.next, name }, { onSettled: () => setPending(null) });

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {ACTIONS[status].map((action) => (
          <Button
            key={action.next}
            variant={action.confirm ? "secondary" : "primary"}
            size="sm"
            disabled={!can("MANAGE_SCHOOLS") || mutation.isPending}
            onClick={() => (action.confirm ? setPending(action) : run(action))}
          >
            <action.icon aria-hidden="true" />
            {action.label}
          </Button>
        ))}
      </div>
      <RoleLockNote action="MANAGE_SCHOOLS" />
      <ConfirmDialog
        open={pending !== null}
        onClose={() => setPending(null)}
        onConfirm={() => pending && run(pending)}
        title={`${pending?.label} ${name}?`}
        message={pending?.confirm ?? ""}
        confirmLabel={pending?.label}
        loading={mutation.isPending}
      />
    </div>
  );
};
