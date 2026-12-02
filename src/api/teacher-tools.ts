import apiClient from "./client";
import { BANK_PAGE_SIZE } from "@/lib/teacher-tools";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type {
  AiDraft,
  BankQuestion,
  BankQuestionEdit,
  GenerateQuestionsInput,
  LessonNote,
  ReportCommentTarget,
} from "@/types/teacher-tools";

export const teacherToolsApi = {
  lessonNote: (lessonId: string) => apiClient.get<ApiResponse<LessonNote>>(`/lessons/${lessonId}/note`),
  saveLessonNote: (lessonId: string, content: string) =>
    apiClient.put<ApiResponse<LessonNote>>(`/lessons/${lessonId}/note`, { content }),
  draftLessonNote: (lessonId: string) => apiClient.post<ApiResponse<AiDraft>>(`/lessons/${lessonId}/note/draft`),
  questionBank: (lessonId: string, page: number) =>
    apiClient.get<PaginatedResponse<BankQuestion>>("/question-bank", {
      params: { lessonId, page, limit: BANK_PAGE_SIZE },
    }),
  generateQuestions: (input: GenerateQuestionsInput) =>
    apiClient.post<ApiResponse<BankQuestion[]>>("/question-bank/generate", input),
  editQuestion: (id: string, edit: BankQuestionEdit) =>
    apiClient.patch<ApiResponse<BankQuestion>>(`/question-bank/${id}`, edit),
  deleteQuestion: (id: string) => apiClient.delete(`/question-bank/${id}`),
  draftReportComment: (target: ReportCommentTarget) =>
    apiClient.post<ApiResponse<AiDraft>>("/term-reports/comment-draft", target),
};
