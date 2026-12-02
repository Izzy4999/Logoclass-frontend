import type { ReactNode } from "react";

import { RoleLockNote } from "@/components/super/RoleLockNote";
import { usePlatformRole } from "@/hooks/usePlatformRole";
import type { PlatformAction } from "@/types/platform";

/** Disables every control inside when the platform role lacks `action`, and says who can act. */
export const RoleGatedSection = ({ action, children }: { action: PlatformAction; children: ReactNode }) => {
  const { can } = usePlatformRole();
  return (
    <div>
      <RoleLockNote action={action} />
      <fieldset disabled={!can(action)} className="m-0 min-w-0 border-0 p-0 disabled:opacity-90">
        {children}
      </fieldset>
    </div>
  );
};
