import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { assignmentsApi } from "@/api/assignments";
import { toastApiError } from "@/lib/api-error";
import { ASSIGNMENT_QUERY_KEY } from "@/lib/assignments";
import { toast } from "@/lib/toast";
import type { MyAssignmentsParams } from "@/types/assignment";

/** Published assignments in the caller's own classes (students). */
export const useMyAssignments = (params: MyAssignmentsParams = {}, enabled = true) =>
  useQuery({
    queryKey: ASSIGNMENT_QUERY_KEY.mine(params),
    queryFn: () => assignmentsApi.mine(params),
    select: (response) => response.data,
    enabled,
  });

export const useMyAssignment = (id: string | undefined) =>
  useQuery({
    queryKey: ASSIGNMENT_QUERY_KEY.myAssignment(id ?? ""),
    queryFn: () => assignmentsApi.getMine(id ?? ""),
    select: (response) => response.data.data,
    enabled: Boolean(id),
  });

export const useMySubmission = (id: string | undefined) =>
  useQuery({
    queryKey: ASSIGNMENT_QUERY_KEY.mySubmission(id ?? ""),
    queryFn: () => assignmentsApi.mySubmission(id ?? ""),
    select: (response) => response.data.data,
    enabled: Boolean(id),
  });

export const useSubmitWork = (assignmentId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (fileUrl: string) => assignmentsApi.submit(assignmentId, { fileUrls: [fileUrl] }),
    onSuccess: () => {
      toast.success("Work submitted");
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ASSIGNMENT_QUERY_KEY.mySubmission(assignmentId) }),
        queryClient.invalidateQueries({ queryKey: ASSIGNMENT_QUERY_KEY.MINE }),
      ]);
    },
    onError: toastApiError("Could not submit your work"),
  });
};
