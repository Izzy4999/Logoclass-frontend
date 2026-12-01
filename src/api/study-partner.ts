import apiClient from "./client";
import { ASSESSMENT_KIND_PATH, STUDENT_ASKS_PAGE_SIZE } from "@/lib/study-partner";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type {
  AiAssessmentKind,
  AiHelpLevel,
  StudentAsk,
  StudentAsksFilter,
  StudyPartnerSettings,
} from "@/types/study-partner";

export const studyPartnerApi = {
  settings: () => apiClient.get<ApiResponse<StudyPartnerSettings>>("/ai/study-partner/settings"),
  updateSettings: (settings: Partial<StudyPartnerSettings>) =>
    apiClient.patch<ApiResponse<StudyPartnerSettings>>("/ai/study-partner/settings", settings),
  setHelpLevel: (kind: AiAssessmentKind, id: string, helpLevel: AiHelpLevel | null) =>
    apiClient.put<ApiResponse<{ id: string; aiHelpLevel: AiHelpLevel | null }>>(
      `/${ASSESSMENT_KIND_PATH[kind]}/${id}/ai-help-level`,
      { helpLevel },
    ),
  studentAsks: ({ flaggedOnly, page }: StudentAsksFilter) =>
    apiClient.get<PaginatedResponse<StudentAsk>>("/ai/asks", {
      params: { page, limit: STUDENT_ASKS_PAGE_SIZE, ...(flaggedOnly && { flagged: true }) },
    }),
};
