import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { PublicSchool } from "@/types/school";

/** Public sign-in page data; no token needed. */
export const schoolsApi = {
  current: () => apiClient.get<ApiResponse<PublicSchool | null>>("/schools/current"),

  bySlug: (slug: string) => apiClient.get<ApiResponse<PublicSchool>>(`/schools/${encodeURIComponent(slug)}`),

  lookup: (query: string) => apiClient.get<ApiResponse<PublicSchool[]>>("/schools/lookup", { params: { q: query } }),
};
