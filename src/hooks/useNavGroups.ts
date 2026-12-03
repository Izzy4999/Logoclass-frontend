import { useAuth } from "@/hooks/useAuth";
import { usePlatformRole } from "@/hooks/usePlatformRole";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { userHasFeature } from "@/lib/features";
import {
  ACCOUNT_NAV, PARENT_ACCOUNT_NAV, PARENT_NAV, STUDENT_NAV, SUPER_ADMIN_NAV, TEACHER_NAV, adminNav,
} from "@/lib/navigation";
import { useUiStore } from "@/stores/uiStore";
import type { NavGroup, ResolvedNavGroup } from "@/types/navigation";

/** The signed-in user's navigation, grouped, filtered by permission and school features, with live counts. */
export const useNavGroups = (): ResolvedNavGroup[] => {
  const { user, isSuperAdmin, isStudent, isParent, isTeacher, can, canAny } = useAuth();
  const { labels, institutionType, showAllFeatures } = useSchoolLabels();
  const platform = usePlatformRole();
  const unreadMessages = useUiStore((s) => s.unreadMessages);
  const unreadNotifications = useUiStore((s) => s.unreadNotifications);
  const counts = { unreadMessages, unreadNotifications };

  const roleGroups: NavGroup[] = isSuperAdmin
    ? SUPER_ADMIN_NAV
    : isStudent
      ? STUDENT_NAV
      : isParent
        ? PARENT_NAV
        : isTeacher
          ? TEACHER_NAV
          : adminNav(labels);

  // Messages, notifications and profile are school-scoped routes a parent account is refused on.
  const groups = user?.isParent ? PARENT_ACCOUNT_NAV : [...roleGroups, ACCOUNT_NAV];

  return groups
    .map((group) => ({
      title: group.title,
      items: group.items
        .filter(
          (item) =>
            (item.alwaysShow || (item.platformAction && platform.can(item.platformAction)) || (item.permission && can(item.permission)) || (item.anyPermission && canAny(item.anyPermission))) &&
            (!item.feature || userHasFeature(user, item.feature)) &&
            // Hidden until the school's type loads, so a school never briefly sees another type's menus.
            (!item.institutionTypes ||
              showAllFeatures ||
              (institutionType !== undefined && item.institutionTypes.includes(institutionType))),
        )
        .map((item) => ({ ...item, countValue: item.count ? counts[item.count] : 0 })),
    }))
    .filter((group) => group.items.length > 0);
};
