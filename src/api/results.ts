import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type {
  AssessmentComponent,
  AssessmentComponentInput,
  ClassTermKey,
  CommentsInput,
  ComponentSet,
  CorrectionInput,
  GradeBand,
  GradeBandInput,
  ReportCard,
  ResultGrid,
  ScoreEntry,
  SheetKey,
  SheetSummary,
  TermReportSummary,
} from "@/types/result";

export const assessmentComponentsApi = {
  list: (subjectId?: string) =>
    apiClient.get<ApiResponse<ComponentSet>>("/assessment-components", { params: { subjectId } }),

  create: (input: AssessmentComponentInput) =>
    apiClient.post<ApiResponse<AssessmentComponent>>("/assessment-components", input),

  update: (id: string, input: Partial<Omit<AssessmentComponentInput, "subjectId">> & { retired?: boolean }) =>
    apiClient.patch<ApiResponse<AssessmentComponent>>(`/assessment-components/${id}`, input),

  remove: (id: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/assessment-components/${id}`),
};

export const gradeScaleApi = {
  list: () => apiClient.get<ApiResponse<GradeBand[]>>("/grade-scale"),

  replace: (bands: GradeBandInput[]) =>
    apiClient.put<ApiResponse<GradeBand[]>>("/grade-scale", { bands }),
};

export const resultSheetsApi = {
  list: (key: ClassTermKey) =>
    apiClient.get<ApiResponse<SheetSummary[]>>("/result-sheets", { params: key }),

  grid: (key: SheetKey) =>
    apiClient.get<ApiResponse<ResultGrid>>("/result-sheets/grid", { params: key }),

  saveScores: (key: SheetKey, entries: ScoreEntry[]) =>
    apiClient.put<ApiResponse<ResultGrid>>("/result-sheets/scores", { ...key, entries }),

  approve: (sheetId: string) =>
    apiClient.post<ApiResponse<ResultGrid>>(`/result-sheets/${sheetId}/approve`),

  reopen: (sheetId: string) =>
    apiClient.post<ApiResponse<ResultGrid>>(`/result-sheets/${sheetId}/reopen`),

  publish: (key: ClassTermKey) =>
    apiClient.post<ApiResponse<SheetSummary[]>>("/result-sheets/publish", key),

  correct: (input: CorrectionInput) =>
    apiClient.post<ApiResponse<ResultGrid>>("/result-sheets/corrections", input),
};

export const termReportsApi = {
  list: (key: ClassTermKey) =>
    apiClient.get<ApiResponse<TermReportSummary[]>>("/term-reports", { params: key }),

  saveComments: (input: CommentsInput) =>
    apiClient.put<ApiResponse<TermReportSummary>>("/term-reports/comments", input),

  mine: () => apiClient.get<ApiResponse<ReportCard[]>>("/term-reports/me"),

  pdf: (reportId: string) =>
    apiClient.get<Blob>(`/term-reports/${reportId}/pdf`, { responseType: "blob" }),

  classPdf: (key: ClassTermKey) =>
    apiClient.get<Blob>("/term-reports/pdf", { params: key, responseType: "blob" }),
};
