import { Users } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { ChildAlertSettings } from "@/components/parent/ChildAlertSettings";
import { ChildAttendancePanel } from "@/components/parent/ChildAttendancePanel";
import { ChildFeesPanel } from "@/components/parent/ChildFeesPanel";
import { ChildResultsPanel } from "@/components/parent/ChildResultsPanel";
import { ChildSwitcher } from "@/components/parent/ChildSwitcher";
import { PortalTabs } from "@/components/parent/PortalTabs";
import { useAuth } from "@/hooks/useAuth";
import { useParentChildren } from "@/hooks/useParentChildren";
import { useParentPortalSelection } from "@/hooks/useParentPortalSelection";
import { DEFAULT_PORTAL_TAB } from "@/lib/guardians";
import type { ParentChild, PortalTab } from "@/types/guardian";

const EMPTY: ParentChild[] = [];

const hiddenTabsFor = (child: ParentChild): PortalTab[] => [
  ...(child.sections.results ? [] : (["results"] as const)),
  ...(child.sections.fees ? [] : (["fees"] as const)),
];

const ParentPortal = () => {
  const { user } = useAuth();
  const { data: children = EMPTY, isLoading, isError } = useParentChildren();
  const { child, tab, select } = useParentPortalSelection(children);

  const hidden = child ? hiddenTabsFor(child) : [];
  const activeTab: PortalTab = hidden.includes(tab) ? DEFAULT_PORTAL_TAB : tab;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hello, ${user?.firstName ?? ""}`}
        description="Attendance, results and fees for each of your children, from each child's own school."
        className="mb-0"
      />

      {isLoading && <Skeleton className="h-20 w-full" />}
      {isError && <p className="text-sm text-destructive">Your children could not be loaded. Please try again.</p>}
      {!isLoading && !isError && children.length === 0 && (
        <EmptyState
          icon={Users}
          title="No children linked yet"
          description="When a school adds you as a guardian, confirm the link in the email it sends and your child appears here."
        />
      )}

      {child && (
        <>
          <ChildSwitcher options={children} selectedId={child.studentId} onSelect={(studentId) => select({ child: studentId })} />
          {child.sections.alerts && <ChildAlertSettings key={child.studentId} child={child} />}
          <PortalTabs active={activeTab} hidden={hidden} onSelect={(next) => select({ tab: next })} />
          <div key={`${child.studentId}-${activeTab}`}>
            {activeTab === "attendance" && <ChildAttendancePanel studentId={child.studentId} />}
            {activeTab === "results" && <ChildResultsPanel child={child} />}
            {activeTab === "fees" && <ChildFeesPanel studentId={child.studentId} />}
          </div>
        </>
      )}
    </div>
  );
};

export default ParentPortal;
