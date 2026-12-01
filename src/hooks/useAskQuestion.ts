import { useMutation } from "@tanstack/react-query";

import { askApi } from "@/api/ask";
import { toastApiError } from "@/lib/api-error";
import type { AskTarget } from "@/types/ask";

interface AskTargets {
  lessonId: string;
  subjectId: string | null;
}

/** Asks on submit only: every answer uses the school's AI credits. */
export const useAskQuestion = ({ lessonId, subjectId }: AskTargets) =>
  useMutation({
    mutationFn: async ({ target, question }: { target: AskTarget; question: string }) =>
      (await askApi.ask(target, target === "subject" && subjectId ? subjectId : lessonId, question)).data.data,
    onError: toastApiError("The study partner could not answer"),
  });
