import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { AiUsage, LessonAiSources, PassageSearchResult } from "@/types/ai-index";

export const aiIndexApi = {
  getLessonSources: (lessonId: string) =>
    apiClient.get<ApiResponse<LessonAiSources>>(`/lessons/${lessonId}/ai-sources`),

  searchLesson: (lessonId: string, q: string) =>
    apiClient.get<ApiResponse<PassageSearchResult>>(`/lessons/${lessonId}/passages`, { params: { q } }),

  setAiUsage: (materialId: string, aiUsable: boolean) =>
    apiClient.patch<ApiResponse<AiUsage>>(`/uploads/${materialId}/ai-usage`, { aiUsable }),
};
