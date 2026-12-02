import PageHeader from "@/components/shared/PageHeader";
import { AssessmentComponentsPanel } from "@/components/results/AssessmentComponentsPanel";
import { GradeScaleForm } from "@/components/results/GradeScaleForm";

const ResultsSetupPage = () => (
  <div className="space-y-6">
    <PageHeader
      title="Results setup"
      description="What each score is made of, how much each part counts, and the grade each total earns."
      className="mb-0"
    />
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
      <AssessmentComponentsPanel />
      <GradeScaleForm />
    </div>
  </div>
);

export default ResultsSetupPage;
