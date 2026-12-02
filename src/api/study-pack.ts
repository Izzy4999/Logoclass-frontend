import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { StudyPackView } from "@/types/study-pack";

const base = (lessonId: string) => `/lessons/${lessonId}/study-pack`;

export const studyPackApi = {
  get: (lessonId: string) => apiClient.get<ApiResponse<StudyPackView>>(base(lessonId)),

  requestNew: (lessonId: string) => apiClient.post<ApiResponse<StudyPackView>>(base(lessonId)),

  bundle: (lessonId: string) => apiClient.get<Blob>(`${base(lessonId)}/bundle`, { responseType: "blob" }),
};
