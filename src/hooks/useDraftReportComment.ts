import { useMutation } from "@tanstack/react-query";

import { teacherToolsApi } from "@/api/teacher-tools";
import { toastApiError } from "@/lib/api-error";
import type { ReportCommentTarget } from "@/types/teacher-tools";

/** A draft from the pupil's term results; it fills the form and is saved only with the teacher's edit. */
export const useDraftReportComment = () =>
  useMutation({
    mutationFn: async (target: ReportCommentTarget) => (await teacherToolsApi.draftReportComment(target)).data.data.draft,
    onError: toastApiError("The AI could not draft a comment"),
  });
