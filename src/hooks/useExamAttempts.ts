import { useQuery } from "@tanstack/react-query";

import { examsApi } from "@/api/exams";
import { EXAM_QUERY_KEY } from "@/lib/exam-monitoring";

export const useExamAttempts = (examId: string) =>
  useQuery({
    queryKey: EXAM_QUERY_KEY.attempts(examId),
    queryFn: () => examsApi.listAttempts(examId),
    select: (response) => response.data.data,
  });

export const useAttemptIntegrity = (examId: string, attemptId: string) =>
  useQuery({
    queryKey: EXAM_QUERY_KEY.integrity(examId, attemptId),
    queryFn: () => examsApi.attemptIntegrity(examId, attemptId),
    select: (response) => response.data.data,
  });

export const useExam = (examId: string) =>
  useQuery({
    queryKey: [...EXAM_QUERY_KEY.ALL, examId],
    queryFn: () => examsApi.getById(examId),
    select: (response) => response.data.data,
  });
