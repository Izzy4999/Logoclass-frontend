import { useMutation, useQuery } from "@tanstack/react-query";

import { guardianInvitesApi } from "@/api/guardians";
import { toastApiError } from "@/lib/api-error";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";
import type { AcceptInviteInput } from "@/types/guardian";

/** An invalid or used token is an answer, not a failure worth retrying. */
export const useGuardianInvitePreview = (token: string) =>
  useQuery({
    queryKey: [...GUARDIAN_QUERY_KEY.INVITE, token],
    queryFn: () => guardianInvitesApi.preview(token),
    select: (response) => response.data.data,
    enabled: token.length > 0,
    retry: false,
  });

export const useAcceptGuardianInvite = () =>
  useMutation({
    mutationFn: (input: AcceptInviteInput) => guardianInvitesApi.accept(input),
    onError: toastApiError("Could not confirm the link"),
  });
