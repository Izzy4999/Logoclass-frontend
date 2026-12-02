import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { teacherToolsApi } from "@/api/teacher-tools";
import { toastApiError } from "@/lib/api-error";
import { QUESTION_BANK_KEY } from "@/lib/teacher-tools";
import { toast } from "@/lib/toast";
import type { BankQuestionEdit, GenerateQuestionsInput } from "@/types/teacher-tools";

export const useQuestionBank = (lessonId: string, page: number) =>
  useQuery({
    queryKey: [QUESTION_BANK_KEY, lessonId, page],
    queryFn: async () => (await teacherToolsApi.questionBank(lessonId, page)).data,
    placeholderData: keepPreviousData,
  });

export const useQuestionBankMutations = () => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: [QUESTION_BANK_KEY] });
  const generate = useMutation({
    mutationFn: async (input: GenerateQuestionsInput) => (await teacherToolsApi.generateQuestions(input)).data.data,
    onSuccess: (questions) => {
      toast.success(`${questions.length} question${questions.length === 1 ? "" : "s"} added to the bank`);
      return refresh();
    },
    onError: toastApiError("The AI could not write questions"),
  });
  const edit = useMutation({
    mutationFn: async ({ id, changes }: { id: string; changes: BankQuestionEdit }) =>
      (await teacherToolsApi.editQuestion(id, changes)).data.data,
    onSuccess: () => {
      toast.success("Question saved");
      return refresh();
    },
    onError: toastApiError("Could not save the question"),
  });
  const remove = useMutation({
    mutationFn: (id: string) => teacherToolsApi.deleteQuestion(id),
    onSuccess: () => {
      toast.success("Question removed");
      return refresh();
    },
    onError: toastApiError("Could not remove the question"),
  });
  return { generate, edit, remove };
};
