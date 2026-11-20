import { useState } from "react";
import { BookOpen, Edit2, Plus, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PageHeader from "@/components/shared/PageHeader";
import { PaginationBar } from "@/components/academic/PaginationBar";
import { RecordsEmpty } from "@/components/academic/RecordsEmpty";
import { RecordTable } from "@/components/academic/RecordTable";
import { useLessonMutations } from "@/hooks/useLessonMutations";
import { useLessonsPage } from "@/hooks/useLessonsPage";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { DANGER_ICON_BUTTON, ICON_BUTTON, PRIMARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types/lesson";

const NOT_SET = "Not set";

const LessonsPage = () => {
  const navigate = useNavigate();
  const { labels } = useSchoolLabels();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useLessonsPage(page);
  const { remove, togglePublish } = useLessonMutations();
  const [deleteTarget, setDeleteTarget] = useState<Lesson | null>(null);

  return (
    <div className="p-6">
      <PageHeader
        title="Lessons"
        description="Browse and manage all lessons"
        action={
          <Link to="new" className={PRIMARY_BUTTON}>
            <Plus className="h-4 w-4" /> Add Lesson
          </Link>
        }
      />

      {isLoading ? (
        <LoadingSpinner />
      ) : isError ? (
        <RecordsEmpty icon={BookOpen} title="Could not load lessons" description="Check your connection and refresh the page." />
      ) : !data || data.items.length === 0 ? (
        <RecordsEmpty icon={BookOpen} title="No lessons found" description="Create your first lesson to start teaching." />
      ) : (
        <>
          <RecordTable headings={["Title", labels.level.singular, labels.subject.singular, "Curriculum item", "Order", "Attachments", "Status", "Actions"]}>
            {data.items.map((lesson) => (
              <tr key={lesson.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">
                  <Link to={lesson.id} className="hover:text-primary hover:underline">{lesson.title}</Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lesson.gradeLevel?.name ?? NOT_SET}</td>
                <td className="px-4 py-3 text-muted-foreground">{lesson.subject?.name ?? NOT_SET}</td>
                <td className="px-4 py-3 text-muted-foreground">{lesson.curriculumNode?.title ?? NOT_SET}</td>
                <td className="px-4 py-3 tabular-nums">{lesson.order}</td>
                <td className="px-4 py-3 tabular-nums">{lesson.attachmentCount ?? 0}</td>
                <td className="px-4 py-3">
                  <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium", lesson.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500")}>
                    {lesson.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => togglePublish.mutate(lesson.id)} disabled={togglePublish.isPending} title={lesson.isPublished ? "Unpublish" : "Publish"} className={ICON_BUTTON}>
                      {lesson.isPublished ? <ToggleRight className="h-4 w-4 text-green-600" /> : <ToggleLeft className="h-4 w-4" />}
                    </button>
                    <button type="button" onClick={() => navigate(`${lesson.id}/edit`)} title="Edit" className={ICON_BUTTON}>
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => setDeleteTarget(lesson)} title="Delete" className={DANGER_ICON_BUTTON}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </RecordTable>
          <PaginationBar meta={data.meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title="Delete Lesson"
        message={`Delete "${deleteTarget?.title}"? All attachments will be removed.`}
        confirmLabel="Delete"
      />
    </div>
  );
};

export default LessonsPage;
