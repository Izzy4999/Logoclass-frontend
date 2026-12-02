import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type {
  AcademyEnrolment,
  Certificate,
  EnrolLearnerInput,
  LearnerProgramme,
  MyAcademyEnrolment,
  ProgrammeDelivery,
  ProgrammeDeliveryInput,
  UnlockRuleInput,
} from "@/types/academy";

export const academySetupApi = {
  delivery: (unitId: string) =>
    apiClient.get<ApiResponse<ProgrammeDelivery | null>>(`/academy/programmes/${unitId}/delivery`),

  saveDelivery: (unitId: string, dto: ProgrammeDeliveryInput) =>
    apiClient.put<ApiResponse<ProgrammeDelivery>>(`/academy/programmes/${unitId}/delivery`, dto),

  setUnlockRule: (nodeId: string, dto: UnlockRuleInput) =>
    apiClient.put<ApiResponse<{ id: string }>>(`/academy/modules/${nodeId}/unlock-rule`, dto),

  enrolments: (unitId: string) =>
    apiClient.get<ApiResponse<AcademyEnrolment[]>>(`/academy/programmes/${unitId}/enrolments`),

  enrol: (dto: EnrolLearnerInput) => apiClient.post<ApiResponse<AcademyEnrolment>>("/academy/enrolments", dto),
};

export const academyLearningApi = {
  mine: () => apiClient.get<ApiResponse<MyAcademyEnrolment[]>>("/academy/me/enrolments"),

  programme: (enrolmentId: string) =>
    apiClient.get<ApiResponse<LearnerProgramme>>(`/academy/me/enrolments/${enrolmentId}`),

  checkCompletion: (enrolmentId: string) =>
    apiClient.post<ApiResponse<LearnerProgramme>>(`/academy/me/enrolments/${enrolmentId}/completion`),

  completeLesson: (lessonId: string) =>
    apiClient.post<ApiResponse<LearnerProgramme>>(`/academy/me/lessons/${lessonId}/complete`),

  certificates: () => apiClient.get<ApiResponse<Certificate[]>>("/academy/me/certificates"),
};

/** Public: no sign-in needed. */
export const certificateVerifyApi = {
  verify: (code: string) =>
    apiClient.get<ApiResponse<Certificate>>(`/certificates/verify/${encodeURIComponent(code)}`),
};
