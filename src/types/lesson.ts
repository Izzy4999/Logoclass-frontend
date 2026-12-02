export type ContentType = "VIDEO" | "PDF" | "DOCUMENT" | "SPREADSHEET" | "PRESENTATION" | "LINK" | "OTHER";
export type VideoProvider = "MUX" | "S3" | "R2";

export interface LessonAttachment {
  id: string;
  lessonId: string;
  materialId: string | null;
  title: string | null;
  contentType: ContentType;
  contentUrl: string;
  mimeType: string | null;
  fileSize: number | null;
  duration: number | null;
  totalPages: number | null;
  videoProvider: VideoProvider | null;
  muxAssetId: string | null;
  order: number;
}

export interface LessonProgress {
  lessonId: string;
  studentId?: string;
  student?: { id: string; firstName: string; lastName: string };
  watchedSeconds: number;
  currentPage: number;
  progressPct: number;
  completed: boolean;
  lastAccessedAt: string;
}

export interface Lesson {
  id: string;
  gradeLevel?: { id: string; name: string } | null;
  curriculumNode?: { id: string; title: string } | null;
  term?: { id: string; name: string } | null;
  title: string;
  description: string | null;
  isPublished: boolean;
  order: number;
  subject?: { id: string; name: string; code: string | null } | null;
  attachments?: LessonAttachment[];
  attachmentCount?: number;
  quiz?: { id: string; title: string; timeLimit: number | null; questionCount: number } | null;
  createdAt: string;
}

/** Create body; the server needs at least one of level, subject or curriculum item, and the level is fixed once created. */
export interface LessonInput {
  gradeLevelId?: string;
  curriculumNodeId?: string;
  subjectId?: string;
  termId?: string;
  title: string;
  description?: string;
  isPublished?: boolean;
  materialIds?: string[];
}

export type LessonUpdateInput = Partial<Omit<LessonInput, "gradeLevelId">>;

export interface LessonListParams {
  page?: number;
  limit?: number;
  gradeLevelId?: string;
  subjectId?: string;
  curriculumNodeId?: string;
  termId?: string;
}

/** A file in the lesson form: queued until save, or already attached. */
export interface StagedFile {
  key: string;
  name: string;
  file?: File;
  status: "queued" | "done";
  materialId?: string;
  size?: number;
  contentType?: string;
}
