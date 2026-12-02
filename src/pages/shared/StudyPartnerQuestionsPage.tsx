import { useState } from "react";
import { MessageCircleQuestion } from "lucide-react";

import { StudentAskItem } from "@/components/ai/study-partner/StudentAskItem";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/Button";
import { useStudentAsks } from "@/hooks/useStudentAsks";

/** Teachers see what students asked the study partner; flagged questions looked like open set work. */
const StudyPartnerQuestionsPage = () => {
  const [flaggedOnly, setFlaggedOnly] = useState(true);
  const [page, setPage] = useState(1);
  const asks = useStudentAsks({ flaggedOnly, page });
  const meta = asks.data?.meta;
  const rows = asks.data?.data ?? [];

  return (
    <div className="p-6 max-w-3xl">
      <PageHeader
        title="Study partner questions"
        description="What students asked the AI. Flagged questions matched an open assignment, quiz or exam."
      />
      <label className="mb-4 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={flaggedOnly}
          onChange={(event) => {
            setFlaggedOnly(event.target.checked);
            setPage(1);
          }}
        />
        Flagged only
      </label>

      {asks.isLoading && <LoadingSpinner />}
      {asks.isError && <p className="text-sm text-destructive">Could not load the questions. Try again shortly.</p>}
      {!asks.isLoading && !asks.isError && rows.length === 0 && (
        <EmptyState
          icon={MessageCircleQuestion}
          title={flaggedOnly ? "No flagged questions" : "No questions yet"}
          description="Questions appear here once students ask the study partner."
        />
      )}
      <ul className="space-y-3">
        {rows.map((ask) => (
          <StudentAskItem key={ask.id} ask={ask} />
        ))}
      </ul>

      {meta && meta.totalPages > 1 && (
        <nav aria-label="Pages" className="mt-6 flex items-center justify-between text-sm">
          <Button variant="secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </Button>
          <span className="text-muted-foreground">
            Page {meta.page} of {meta.totalPages}
          </span>
          <Button variant="secondary" disabled={page >= meta.totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
        </nav>
      )}
    </div>
  );
};

export default StudyPartnerQuestionsPage;
