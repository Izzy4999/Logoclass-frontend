import { useParams } from "react-router-dom";
import { Users } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { ExamAttemptList } from "@/components/exams/ExamAttemptList";
import { useExam, useExamAttempts } from "@/hooks/useExamAttempts";

const ExamAttemptsPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const exam = useExam(id);
  const attempts = useExamAttempts(id);

  return (
    <div className="space-y-5">
      <PageHeader
        title={exam.data ? `${exam.data.title}: attempts` : "Attempts"}
        description="Open an attempt to see its timeline, IP address and device. Signals are evidence to review, not proof."
      />
      {attempts.isLoading && <LoadingSpinner />}
      {attempts.isError && <EmptyState title="Attempts could not be loaded" description="Refresh the page to try again." />}
      {attempts.data?.length === 0 && (
        <EmptyState icon={Users} title="No attempts yet" description="Attempts appear here as soon as a student starts the exam." />
      )}
      {attempts.data && attempts.data.length > 0 && <ExamAttemptList examId={id} attempts={attempts.data} />}
    </div>
  );
};

export default ExamAttemptsPage;
