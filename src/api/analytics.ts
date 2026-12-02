import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { SchoolAnalytics } from "@/types/analytics";

export const analyticsApi = {
  school: () => apiClient.get<ApiResponse<SchoolAnalytics>>("/analytics/school"),
};
