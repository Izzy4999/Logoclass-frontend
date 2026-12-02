import { Navigate, Outlet, useLocation } from "react-router-dom";
import { usePlatformRole } from "@/hooks/usePlatformRole";
import { PLATFORM_ROUTE } from "@/lib/platform";
import type { PlatformAction } from "@/types/platform";
import { useAuth } from "@/hooks/useAuth";
import { FeatureDisabledNotice } from "@/components/shared/FeatureDisabledNotice";
import { userHasFeature } from "@/lib/features";
import type { Permission } from "@/types/role";
import type { FeatureKey } from "@/types/tenant";

/** Redirect to /login if not authenticated; redirect to /change-password if must change */
export function ProtectedRoute() {
  const { isAuthenticated, mustChangePassword } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (mustChangePassword) {
    return <Navigate to="/change-password" replace />;
  }
  return <Outlet />;
}

/** Redirect to /dashboard if already authenticated */
export function GuestRoute() {
  const { isAuthenticated, mustChangePassword } = useAuth();
  if (isAuthenticated && !mustChangePassword) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

/** Only accessible when authenticated AND mustChangePassword is true */
export function ForcePasswordChangeRoute() {
  const { isAuthenticated, mustChangePassword } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (!mustChangePassword) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

/** Super admin only */
export function SuperAdminRoute() {
  const { isSuperAdmin } = useAuth();
  if (!isSuperAdmin) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

/** Platform staff route that needs one platform action; others land on the Overview. */
export function PlatformActionRoute({ action }: { action: PlatformAction }) {
  const { can } = usePlatformRole();
  return can(action) ? <Outlet /> : <Navigate to={PLATFORM_ROUTE.OVERVIEW} replace />;
}

/** Permission-gated route */
interface PermissionRouteProps {
  permissions: Permission[];
}
export function PermissionRoute({ permissions }: PermissionRouteProps) {
  const { canAny, isSuperAdmin } = useAuth();
  if (isSuperAdmin || canAny(permissions)) {
    return <Outlet />;
  }
  return <Navigate to="/dashboard" replace />;
}

/** Feature-gated route: a URL typed by hand shows a clear notice instead of a page whose API calls are refused. */
interface FeatureRouteProps {
  feature: FeatureKey;
}
export function FeatureRoute({ feature }: FeatureRouteProps) {
  const { user } = useAuth();
  return userHasFeature(user, feature) ? <Outlet /> : <FeatureDisabledNotice />;
}
