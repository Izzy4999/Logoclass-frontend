import { useAuth } from "@/hooks/useAuth";
import { ACTION_NEEDS, platformRoleCan } from "@/lib/platform";
import type { PlatformAction } from "@/types/platform";

/** The signed-in staff member's platform role and what it allows; hides nothing the server would allow. */
export const usePlatformRole = () => {
  const { user } = useAuth();
  const role = user?.platformRole ?? null;
  return {
    role,
    can: (action: PlatformAction): boolean => platformRoleCan(role, action),
    needs: (action: PlatformAction): string => ACTION_NEEDS[action],
  };
};
