import { SchoolAddressCard } from "@/components/school-identity/SchoolAddressCard";
import { formatDate } from "@/lib/utils";
import type { Tenant } from "@/types/tenant";

const Fact = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[12.5px] text-muted-foreground">{label}</dt>
    <dd className="mt-0.5 font-medium">{value}</dd>
  </div>
);

export const SchoolOverviewTab = ({ tenant }: { tenant: Tenant }) => (
  <div className="grid gap-5">
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Fact label="Address" value={tenant.address ?? "Not given"} />
      <Fact label="Website" value={tenant.website ?? "Not given"} />
      <Fact label="Timezone" value={tenant.timezone} />
      <Fact label="On Logoclass since" value={tenant.createdAt ? formatDate(tenant.createdAt) : "Unknown"} />
    </dl>
    <SchoolAddressCard slug={tenant.slug} code={tenant.code} />
  </div>
);
