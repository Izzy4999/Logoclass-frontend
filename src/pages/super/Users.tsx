import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { SchoolUsersTab } from "@/components/super/school/SchoolUsersTab";
import { Panel } from "@/components/ui/Panel";
import { inputClass } from "@/lib/form-styles";

const SCHOOL_PICKER_LIMIT = 100;

const SuperUsers = () => {
  const [tenantId, setTenantId] = useState("");
  const schools = useQuery({
    queryKey: ["tenants", { limit: SCHOOL_PICKER_LIMIT }],
    queryFn: () => tenantsApi.list({ limit: SCHOOL_PICKER_LIMIT }),
    select: (res) => res.data.data,
  });

  return (
    <div>
      <PageHeader title="Users" description="People in any school. Read-only for every platform role." />
      <label className="mb-5 block max-w-xs text-[13px] font-medium">
        School
        <select value={tenantId} onChange={(event) => setTenantId(event.target.value)} className={inputClass(false)}>
          <option value="">Choose a school</option>
          {(schools.data ?? []).map((school) => <option key={school.id} value={school.id}>{school.name}</option>)}
        </select>
      </label>
      <Panel className="p-5 sm:p-6">
        {tenantId ? <SchoolUsersTab key={tenantId} tenantId={tenantId} /> : <EmptyState title="Choose a school" description="Its users are listed here." />}
      </Panel>
    </div>
  );
};

export default SuperUsers;
