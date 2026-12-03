import apiClient from "./client";
import { LIST_PAGE_SIZE } from "@/lib/academic";
import { USER_ROLE_NAME } from "@/lib/users";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { AcademicUnit, AcademicUnitInput, AppliedTemplate, ApplyTemplateInput, CurriculumLessonInput, CurriculumNode, CurriculumNodeInput, CurriculumOwner, InstitutionTemplate, QuickSetupDefaults, QuickSetupInput, QuickSetupResult } from "@/types/academic";
import type { Subject } from "@/types/class";
import type { Lesson } from "@/types/lesson";
import type { User } from "@/types/user";

export const academicSetupApi = {
  listTemplates: () =>
    apiClient.get<ApiResponse<InstitutionTemplate[]>>("/academic-setup/templates"),

  applyTemplate: ({ type, stages }: ApplyTemplateInput) =>
    apiClient.post<ApiResponse<AppliedTemplate>>("/academic-setup/apply-template", { institutionType: type, stages }),
};

/** Paths come from quickSetupPaths, so a school and platform staff acting for one share these calls. */
export const quickSetupApi = {
  defaults: (path: string) => apiClient.get<ApiResponse<QuickSetupDefaults>>(path),
  run: (path: string, input: QuickSetupInput) => apiClient.post<ApiResponse<QuickSetupResult>>(path, input),
};

export const academicUnitsApi = {
  list: () => apiClient.get<ApiResponse<AcademicUnit[]>>("/academic-units"),

  create: (dto: AcademicUnitInput) =>
    apiClient.post<ApiResponse<AcademicUnit>>("/academic-units", dto),

  update: (id: string, dto: Partial<AcademicUnitInput>) =>
    apiClient.patch<ApiResponse<AcademicUnit>>(`/academic-units/${id}`, dto),

  remove: (id: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/academic-units/${id}`),
};

export const curriculumApi = {
  list: (owner: CurriculumOwner) =>
    apiClient.get<ApiResponse<CurriculumNode[]>>("/curriculum-nodes", { params: owner }),

  create: (dto: CurriculumNodeInput) =>
    apiClient.post<ApiResponse<CurriculumNode>>("/curriculum-nodes", dto),

  update: (id: string, dto: Partial<Pick<CurriculumNodeInput, "title" | "typeLabel">>) =>
    apiClient.patch<ApiResponse<CurriculumNode>>(`/curriculum-nodes/${id}`, dto),

  remove: (id: string) =>
    apiClient.delete<ApiResponse<{ message: string }>>(`/curriculum-nodes/${id}`),

  addLesson: (dto: CurriculumLessonInput) =>
    apiClient.post<ApiResponse<Lesson>>("/lessons", dto),
};

/** One page of subjects in the shape InfiniteSelect reads. */
export const fetchSubjectsPage = async ({ page, search }: { page: number; search: string }) => {
  const response = await apiClient.get<PaginatedResponse<Subject>>("/subjects", {
    params: { page, search: search || undefined, limit: LIST_PAGE_SIZE, roleName: USER_ROLE_NAME.TEACHER },
  });
  return { data: response.data.data, meta: response.data.meta };
};

/** One page of staff for the class-teacher picker, in the shape InfiniteSelect reads. */
export const fetchUsersPage = async ({ page, search }: { page: number; search: string }) => {
  const response = await apiClient.get<PaginatedResponse<User>>("/users", {
    params: { page, search: search || undefined, limit: LIST_PAGE_SIZE },
  });
  return { data: response.data.data, meta: response.data.meta };
};
