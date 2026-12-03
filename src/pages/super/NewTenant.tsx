import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import PageHeader from "@/components/shared/PageHeader";
import { SchoolRegistrationForm } from "@/components/auth/SchoolRegistrationForm";
import { Panel } from "@/components/ui/Panel";
import { TENANTS_PATH, useCreateSchool } from "@/hooks/useCreateSchool";

const NewTenant = () => {
  const createSchool = useCreateSchool();

  return (
    <div className="mx-auto max-w-2xl p-6">
      <Link to={TENANTS_PATH} className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All schools
      </Link>
      <PageHeader
        title="Add a school"
        description="The school goes live immediately, with no approval step. Its admin gets a generated password by email."
      />
      <Panel className="p-5 sm:p-6">
        <SchoolRegistrationForm
          onSubmit={(values) => createSchool.mutate(values)}
          isPending={createSchool.isPending}
          submitLabel="Create school"
          pendingLabel="Creating…"
        />
      </Panel>
    </div>
  );
};

export default NewTenant;
