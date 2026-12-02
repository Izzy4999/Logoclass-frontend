import { CourseOfferingsPanel } from "@/components/course-registration/CourseOfferingsPanel";
import { CoursePrerequisitesPanel } from "@/components/course-registration/CoursePrerequisitesPanel";
import { RegistrationSettingsForm } from "@/components/course-registration/RegistrationSettingsForm";
import { TermSelect } from "@/components/course-registration/TermSelect";
import PageHeader from "@/components/shared/PageHeader";
import { useSelectedTerm } from "@/hooks/useSelectedTerm";

const CourseRegistrationSetupPage = () => {
  const { terms, selected, select, isLoading } = useSelectedTerm();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course registration"
        description="Set each semester's registration window and credit load, the courses offered, and their prerequisites."
        className="mb-0"
        action={selected && <TermSelect terms={terms} value={selected.id} onChange={select} />}
      />
      {!isLoading && !selected && (
        <p className="text-sm text-muted-foreground">Add terms (semesters) to the current academic year first.</p>
      )}
      {selected && <RegistrationSettingsForm term={selected} />}
      <CourseOfferingsPanel />
      <CoursePrerequisitesPanel />
    </div>
  );
};

export default CourseRegistrationSetupPage;
