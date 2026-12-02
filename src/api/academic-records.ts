import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type {
  AcademicRecord,
  IssueTranscriptInput,
  StandingRule,
  Transcript,
  TranscriptSummary,
} from "@/types/academic-records";

export const academicRecordsApi = {
  mine: () => apiClient.get<ApiResponse<AcademicRecord>>("/academic-records/me"),

  forStudent: (studentId: string) => apiClient.get<ApiResponse<AcademicRecord>>(`/academic-records/students/${studentId}`),

  standingRule: () => apiClient.get<ApiResponse<StandingRule>>("/academic-records/standing-rule"),

  saveStandingRule: (dto: StandingRule) => apiClient.put<ApiResponse<StandingRule>>("/academic-records/standing-rule", dto),
};

export const transcriptsApi = {
  issue: (dto: IssueTranscriptInput) => apiClient.post<ApiResponse<Transcript>>("/transcripts", dto),

  list: (studentId: string) => apiClient.get<ApiResponse<TranscriptSummary[]>>("/transcripts", { params: { studentId } }),

  mine: () => apiClient.get<ApiResponse<TranscriptSummary[]>>("/transcripts/me"),

  get: (id: string) => apiClient.get<ApiResponse<Transcript>>(`/transcripts/${id}`),
};
