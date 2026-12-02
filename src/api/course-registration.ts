import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type {
  CourseOffering,
  CourseOfferingFilter,
  CourseOfferingInput,
  CoursePrerequisite,
  CoursePrerequisiteInput,
  CourseRegistration,
  RegistrationSettingsInput,
  RegistrationTerm,
} from "@/types/course-registration";

export const courseRegistrationApi = {
  mine: (termId: string) =>
    apiClient.get<ApiResponse<CourseRegistration>>("/course-registration/me", { params: { termId } }),

  register: (termId: string, subjectIds: string[]) =>
    apiClient.put<ApiResponse<CourseRegistration>>("/course-registration/me", { termId, subjectIds }),

  saveSettings: (termId: string, dto: RegistrationSettingsInput) =>
    apiClient.put<ApiResponse<RegistrationTerm>>(`/terms/${termId}/course-registration`, dto),
};

export const courseOfferingsApi = {
  list: (filter: CourseOfferingFilter) =>
    apiClient.get<ApiResponse<CourseOffering[]>>("/course-offerings", { params: filter }),

  create: (dto: CourseOfferingInput) => apiClient.post<ApiResponse<CourseOffering>>("/course-offerings", dto),

  remove: (id: string) => apiClient.delete<ApiResponse<{ id: string }>>(`/course-offerings/${id}`),
};

export const coursePrerequisitesApi = {
  list: () => apiClient.get<ApiResponse<CoursePrerequisite[]>>("/course-prerequisites"),

  create: (dto: CoursePrerequisiteInput) =>
    apiClient.post<ApiResponse<CoursePrerequisite>>("/course-prerequisites", dto),

  remove: (id: string) => apiClient.delete<ApiResponse<{ id: string }>>(`/course-prerequisites/${id}`),
};
