import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { usersApi } from "@/api/users";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { CreateUserForm } from "@/schemas/user";
import type { User } from "@/types/user";

export type UserAction = "delete" | "activate" | "deactivate" | "reset";

const ACTION_CALL: Record<UserAction, (id: string) => Promise<unknown>> = {
  delete: usersApi.delete,
  activate: usersApi.activate,
  deactivate: usersApi.deactivate,
  reset: usersApi.resetPassword,
};

const ACTION_DONE: Record<UserAction, string> = {
  delete: "User deleted",
  activate: "User reactivated",
  deactivate: "User deactivated",
  reset: "Password reset sent",
};

/** Create and row-level actions for the Users page; outcomes surface as toasts. */
export const useUserActions = () => {
  const queryClient = useQueryClient();
  const [pending, setPending] = useState<{ type: UserAction; user: User } | null>(null);
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: ["users"] });

  const create = useMutation({
    mutationFn: (input: CreateUserForm) => usersApi.create(input),
    onSuccess: (_response, input) => {
      toast.success("User added", `A temporary password was emailed to ${input.email}.`);
      return refresh();
    },
    onError: toastApiError("Couldn't add this user"),
  });

  const runAction = useMutation({
    mutationFn: ({ type, user }: { type: UserAction; user: User }) => ACTION_CALL[type](user.id),
    onSuccess: (_response, { type }) => {
      toast.success(ACTION_DONE[type]);
      setPending(null);
      return refresh();
    },
    onError: toastApiError("That didn't go through"),
  });

  const confirmPending = (): void => {
    if (pending) runAction.mutate(pending);
  };

  return { create, pending, setPending, confirmPending, isActionPending: runAction.isPending };
};
