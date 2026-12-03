import apiClient from "./client";
import { uploadFile } from "./upload";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type {
  AttemptIntegrity,
  ClientExamEventType,
  Exam,
  ExamAttempt,
  ExamAttemptRow,
  ExamAttemptSession,
  ExamQuestion,
  MyExam,
  SavedAnswers,
} from "@/types/exam";
import { EXAM_SESSION_HEADER } from "@/lib/exam-monitoring";

const sessionHeaders = (sessionToken: string) => ({ headers: { [EXAM_SESSION_HEADER]: sessionToken } });

export const examsApi = {
  list: (params?: PaginationParams & { classId?: string; status?: string }) =>
    apiClient.get<PaginatedResponse<Exam>>("/exams", { params }),

  create: (dto: Partial<Exam>) =>
    apiClient.post<ApiResponse<Exam>>("/exams", dto),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Exam>>(`/exams/${id}`),

  update: (id: string, dto: Partial<Exam>) =>
    apiClient.patch<ApiResponse<Exam>>(`/exams/${id}`, dto),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/exams/${id}`),

  updateStatus: (id: string, status: string) =>
    apiClient.patch<ApiResponse<Exam>>(`/exams/${id}/status`, { status }),

  /** The exam's questions as Excel in the upload format; blank when it has none. */
  questionSheet: (id: string) => apiClient.get<Blob>(`/exams/${id}/questions/sheet`, { responseType: "blob" }),

  /** Adds the sheet's questions after the existing ones; any bad row adds nothing. */
  uploadQuestionSheet: (id: string, file: File) => uploadFile<{ created: number }>(`/exams/${id}/questions/sheet`, file),

  setQuestions: (id: string, questions: Partial<ExamQuestion>[]) =>
    apiClient.post<ApiResponse<{ questionCount: number; totalMarks: number }>>(`/exams/${id}/questions`, { questions }),

  addParticipants: (id: string, studentIds: string[]) =>
    apiClient.post<ApiResponse<{ participantCount: number }>>(`/exams/${id}/participants`, { studentIds }),

  listParticipants: (id: string) =>
    apiClient.get<ApiResponse<Exam["participants"]>>(`/exams/${id}/participants`),

  join: (id: string) =>
    apiClient.post<ApiResponse<{ token: string; url: string; roomName: string }>>(`/exams/${id}/join`),

  mine: () => apiClient.get<ApiResponse<MyExam[]>>("/exams/mine"),

  /** Resends the tab's token, if any, so a reload resumes instead of taking the session over. */
  startAttempt: (id: string, sessionToken: string | null) =>
    apiClient.post<ApiResponse<ExamAttemptSession>>(
      `/exams/${id}/attempt/start`,
      {},
      sessionToken ? sessionHeaders(sessionToken) : undefined,
    ),

  saveAnswers: (id: string, sessionToken: string, answers: Record<string, string>) =>
    apiClient.put<ApiResponse<SavedAnswers>>(`/exams/${id}/attempt/answers`, { answers }, sessionHeaders(sessionToken)),

  submitAttempt: (id: string, sessionToken: string, answers: Record<string, string>) =>
    apiClient.post<ApiResponse<ExamAttempt>>(`/exams/${id}/attempt`, { answers }, sessionHeaders(sessionToken)),

  recordEvent: (id: string, sessionToken: string, event: { id: string; type: ClientExamEventType }) =>
    apiClient.post<ApiResponse<{ id: string }>>(`/exams/${id}/attempt/events`, event, sessionHeaders(sessionToken)),

  attemptIntegrity: (examId: string, attemptId: string) =>
    apiClient.get<ApiResponse<AttemptIntegrity>>(`/exams/${examId}/attempts/${attemptId}/integrity`),

  getMyAttempt: (id: string) =>
    apiClient.get<ApiResponse<ExamAttempt>>(`/exams/${id}/my-attempt`),

  listAttempts: (id: string) =>
    apiClient.get<ApiResponse<ExamAttemptRow[]>>(`/exams/${id}/attempts`),

  gradeAttempt: (examId: string, attemptId: string, dto: { manualScore: number; teacherNotes?: string }) =>
    apiClient.patch<ApiResponse<ExamAttempt>>(`/exams/${examId}/attempts/${attemptId}/grade`, dto),
};
