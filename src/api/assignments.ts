import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { Assignment, AssignmentSubmission, MyAssignment, MyAssignmentsParams, MySubmission } from "@/types/assignment";

export const assignmentsApi = {
  list: (params?: PaginationParams & { classId?: string; status?: string }) =>
    apiClient.get<PaginatedResponse<Assignment>>("/assignments", { params }),

  create: (dto: { classId: string; lessonId?: string; termId?: string; title: string; description?: string; dueDate?: string; totalMarks?: number; status?: string }) =>
    apiClient.post<ApiResponse<Assignment>>("/assignments", dto),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Assignment>>(`/assignments/${id}`),

  update: (id: string, dto: Partial<{ title: string; description: string; dueDate: string; totalMarks: number; status: string }>) =>
    apiClient.patch<ApiResponse<Assignment>>(`/assignments/${id}`, dto),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/assignments/${id}`),

  // Student: published assignments in the caller's own classes
  mine: (params?: MyAssignmentsParams) =>
    apiClient.get<PaginatedResponse<MyAssignment>>("/assignments/mine", { params }),

  getMine: (id: string) =>
    apiClient.get<ApiResponse<MyAssignment>>(`/assignments/mine/${id}`),

  mySubmission: (assignmentId: string) =>
    apiClient.get<ApiResponse<MySubmission | null>>(`/assignments/${assignmentId}/my-submission`),

  /** Submits the caller's own work; the API takes the student from the token. */
  submit: (assignmentId: string, dto: { fileUrls: string[] }) =>
    apiClient.post<ApiResponse<MySubmission>>(`/assignments/${assignmentId}/submissions`, dto),

  // Submissions (staff)

  listSubmissions: (assignmentId: string) =>
    apiClient.get<ApiResponse<AssignmentSubmission[]>>(`/assignments/${assignmentId}/submissions`),

  getSubmission: (assignmentId: string, submissionId: string) =>
    apiClient.get<ApiResponse<AssignmentSubmission>>(`/assignments/${assignmentId}/submissions/${submissionId}`),

  grade: (assignmentId: string, submissionId: string, dto: { grade: number; feedback?: string }) =>
    apiClient.patch<ApiResponse<AssignmentSubmission>>(`/assignments/${assignmentId}/submissions/${submissionId}/grade`, dto),

  deleteSubmission: (assignmentId: string, submissionId: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/assignments/${assignmentId}/submissions/${submissionId}`),
};
