import { ArrowLeft, BookOpen } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { RecordsEmpty } from "@/components/academic/RecordsEmpty";
import { LessonEditor } from "@/components/lessons/LessonEditor";
import { useLesson } from "@/hooks/useLesson";
import { LESSONS_PATH } from "@/lib/lessons";

const LessonFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: lesson, isLoading, isError } = useLesson(id);
  const backToList = (): void => {
    void navigate(LESSONS_PATH);
  };

  return (
    <div className="p-6 max-w-2xl space-y-4">
      <PageHeader
        title={id ? "Edit Lesson" : "Add Lesson"}
        action={
          <button type="button" onClick={backToList} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Lessons
          </button>
        }
      />
      {id && isLoading ? (
        <LoadingSpinner />
      ) : id && (isError || !lesson) ? (
        <RecordsEmpty icon={BookOpen} title="Could not load this lesson" description="It may have been deleted. Go back to the list and try again." />
      ) : (
        <LessonEditor key={lesson?.id ?? "new"} lesson={lesson} onDeleted={backToList} />
      )}
    </div>
  );
};

export default LessonFormPage;
