import type { LessonForm } from "@/schemas/lesson";
import type { Lesson, StagedFile } from "@/types/lesson";

export const LESSONS_PATH = "/lessons";
export const LESSON_FILE_ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.mp4,.webm,.mov,.avi";
const UNTITLED_ATTACHMENT = "attachment";
const KB = 1024;
const MB = KB * KB;

export const formatBytes = (bytes: number): string => {
  if (bytes < KB) return `${bytes} B`;
  if (bytes < MB) return `${(bytes / KB).toFixed(1)} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
};

export const lessonFormValues = (lesson: Lesson | undefined): LessonForm => ({
  gradeLevelId: lesson?.gradeLevel?.id ?? "",
  subjectId: lesson?.subject?.id ?? "",
  curriculumNodeId: lesson?.curriculumNode?.id ?? "",
  termId: lesson?.term?.id ?? "",
  title: lesson?.title ?? "",
  description: lesson?.description ?? "",
  isPublished: lesson?.isPublished ?? false,
});

export const attachmentsToStaged = (lesson: Lesson | undefined): StagedFile[] =>
  (lesson?.attachments ?? []).map((attachment) => ({
    key: attachment.id,
    name: attachment.title ?? UNTITLED_ATTACHMENT,
    status: "done",
    materialId: attachment.materialId ?? undefined,
    size: attachment.fileSize ?? 0,
    contentType: attachment.contentType,
  }));

export const filesToStaged = (files: FileList): StagedFile[] =>
  Array.from(files).map((file) => ({
    key: crypto.randomUUID(),
    name: file.name,
    file,
    status: "queued",
    size: file.size,
  }));
