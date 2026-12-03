import { ChevronLeft } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import PageHeader from "@/components/shared/PageHeader";
import { PaymentCollectionPanel } from "@/components/super/PaymentCollectionPanel";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { TenantBillingPanel } from "@/components/super/TenantBillingPanel";
import { TenantFeaturePanel } from "@/components/super/TenantFeaturePanel";
import { RoleGatedSection } from "@/components/super/school/RoleGatedSection";
import { SchoolActivityTab } from "@/components/super/school/SchoolActivityTab";
import { SchoolOverviewTab } from "@/components/super/school/SchoolOverviewTab";
import { SchoolStatusActions } from "@/components/super/school/SchoolStatusActions";
import { SchoolTabs } from "@/components/super/school/SchoolTabs";
import { SchoolSetupTab } from "@/components/super/school/SchoolSetupTab";
import { SchoolUsersTab } from "@/components/super/school/SchoolUsersTab";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { PLATFORM_ROUTE } from "@/lib/platform";
import { type SchoolTab, isSchoolTab } from "@/lib/school-tabs";
import type { Tenant, TenantStatus } from "@/types/tenant";

const STATUS_TONE: Record<TenantStatus, "warning" | "success" | "danger"> = {
  PENDING: "warning",
  ACTIVE: "success",
  SUSPENDED: "danger",
  DISABLED: "danger",
};

const TabBody = ({ tab, tenant }: { tab: SchoolTab; tenant: Tenant }) => {
  switch (tab) {
    case "features":
      return <RoleGatedSection action="MANAGE_SCHOOLS"><TenantFeaturePanel tenantId={tenant.id} features={tenant.features ?? []} /></RoleGatedSection>;
    case "subscription":
      return (
        <RoleGatedSection action="MANAGE_BILLING">
          <div className="grid gap-5 xl:grid-cols-2">
            <TenantBillingPanel tenantId={tenant.id} />
            <PaymentCollectionPanel tenantId={tenant.id} />
          </div>
        </RoleGatedSection>
      );
    case "users":
      return <SchoolUsersTab tenantId={tenant.id} />;
    case "activity":
      return <SchoolActivityTab tenantId={tenant.id} />;
    case "setup":
      return <SchoolSetupTab tenantId={tenant.id} />;
    default:
      return <SchoolOverviewTab tenant={tenant} />;
  }
};

const TenantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [params, setParams] = useSearchParams();
  const requested = params.get("tab");
  const tab: SchoolTab = isSchoolTab(requested) ? requested : "overview";
  const school = useQuery({
    queryKey: ["tenants", id],
    queryFn: () => tenantsApi.getById(id!),
    select: (res) => res.data.data,
    enabled: !!id,
  });

  const back = (
    <Link to={PLATFORM_ROUTE.SCHOOLS} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
      <ChevronLeft className="h-4 w-4" aria-hidden="true" /> All schools
    </Link>
  );

  if (school.isPending) {
    return (
      <Panel className="space-y-4 p-6" aria-busy="true">
        <Skeleton className="h-7 w-1/3" />
        <Skeleton className="h-32 w-full" />
      </Panel>
    );
  }
  if (school.isError) {
    return (
      <div>
        <PageHeader title="School" action={back} />
        <QueryErrorPanel title="We could not load this school." error={school.error} onRetry={() => school.refetch()} />
      </div>
    );
  }

  const tenant = school.data;
  return (
    <div>
      <PageHeader title={tenant.name} description={`${tenant.slug}.logosclass.com`} action={back} />
      <div className="mb-5 flex flex-wrap items-start gap-3">
        <Badge tone={STATUS_TONE[tenant.status]}>{tenant.status.toLowerCase()}</Badge>
        <div className="sm:ml-auto">
          <SchoolStatusActions tenantId={tenant.id} name={tenant.name} status={tenant.status} />
        </div>
      </div>
      <Panel className="px-5 pb-6 sm:px-6">
        <SchoolTabs active={tab} onChange={(next) => setParams(next === "overview" ? {} : { tab: next }, { replace: true })} />
        <div id="school-tab-panel" role="tabpanel" aria-labelledby={`school-tab-${tab}`} className="pt-5">
          <TabBody tab={tab} tenant={tenant} />
        </div>
      </Panel>
    </div>
  );
};

export default TenantDetail;
