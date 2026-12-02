import PageHeader from "@/components/shared/PageHeader";
import { AcademicUnitsPanel } from "@/components/academic/AcademicUnitsPanel";
import { InstitutionTemplatePicker } from "@/components/academic/InstitutionTemplatePicker";
import { SchoolLabelsForm } from "@/components/academic/SchoolLabelsForm";
import { useAuth } from "@/hooks/useAuth";

const AcademicSetupPage = () => {
  const { can } = useAuth();
  const canManageSettings = can("MANAGE_TENANT_SETTINGS");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Academic setup"
        description="How your institution is organised: its type, the words your screens use, and the structure above your levels."
        className="mb-0"
      />
      {canManageSettings && <InstitutionTemplatePicker />}
      <AcademicUnitsPanel />
      {canManageSettings && <SchoolLabelsForm />}
    </div>
  );
};

export default AcademicSetupPage;
