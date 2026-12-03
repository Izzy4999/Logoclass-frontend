import { Link } from "react-router-dom";

import PageHeader from "@/components/shared/PageHeader";
import { SetupWizard } from "@/components/setup/SetupWizard";
import { Panel } from "@/components/ui/Panel";
import { useAuth } from "@/hooks/useAuth";
import { FEATURE, userHasFeature } from "@/lib/features";
import { PRIMARY_BUTTON } from "@/lib/form-styles";
import { IMPORT_ROUTE } from "@/lib/imports";

const USERS_ROUTE = "/users";

const SchoolSetupPage = () => {
  const { user } = useAuth();
  const uploads = userHasFeature(user, FEATURE.BULK_IMPORT)
    ? { to: IMPORT_ROUTE, label: "Upload staff and students" }
    : { to: USERS_ROUTE, label: "Add staff and students" };
  return (
    <div className="space-y-6">
      <PageHeader
        title="School setup"
        description="Answer a few questions and we set up your levels, classes, subjects, session and grading in one go. Prefer to do it yourself? Every part is still in Academic setup."
        className="mb-0"
      />
      <Panel className="p-5 sm:p-6">
        <SetupWizard nextAction={<Link to={uploads.to} className={PRIMARY_BUTTON}>{uploads.label}</Link>} />
      </Panel>
    </div>
  );
};

export default SchoolSetupPage;
