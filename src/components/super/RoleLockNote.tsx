import { Lock } from "lucide-react";

import { usePlatformRole } from "@/hooks/usePlatformRole";
import type { PlatformAction } from "@/types/platform";

/** Says why the actions beside it are disabled; renders nothing when the role allows them. */
export const RoleLockNote = ({ action }: { action: PlatformAction }) => {
  const { can, needs } = usePlatformRole();
  if (can(action)) return null;
  return (
    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
      {needs(action)}
    </p>
  );
};
