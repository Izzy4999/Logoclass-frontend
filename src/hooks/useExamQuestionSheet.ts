import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { examsApi } from "@/api/exams";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import { toast } from "@/lib/toast";
import type { ApiError } from "@/types/api";
import type { ImportProblem } from "@/types/import";

const SHEET_FILE_NAME = "exam-questions.xlsx";

/** Problems the server listed for a rejected sheet, or none for any other failure. */
export const sheetProblems = (error: AxiosError<ApiError> | null): ImportProblem[] =>
  (error?.response?.data?.details as ImportProblem[] | null | undefined) ?? [];

export const useExamQuestionSheet = (examId: string) => {
  const queryClient = useQueryClient();
  const download = useMutation({
    mutationFn: async () => saveBlob((await examsApi.questionSheet(examId)).data, SHEET_FILE_NAME),
    onError: toastApiError("Could not download the questions"),
  });
  const upload = useMutation<number, AxiosError<ApiError>, File>({
    mutationFn: async (file) => (await examsApi.uploadQuestionSheet(examId, file)).data.data.created,
    onSuccess: (created) => {
      toast.success("Questions added", `${created} question${created === 1 ? "" : "s"} added from the sheet.`);
      return queryClient.invalidateQueries({ queryKey: ["exams", examId] });
    },
    onError: toastApiError("No questions were added"),
  });
  return { download, upload };
};
