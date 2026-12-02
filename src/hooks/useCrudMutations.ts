import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";

import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

interface CrudApi<TCreate, TUpdate> {
  create: (input: TCreate) => Promise<AxiosResponse>;
  update: (id: string, input: TUpdate) => Promise<AxiosResponse>;
  remove: (id: string) => Promise<AxiosResponse>;
}

/** Create, update and delete for one kind of record: toasts on success and failure, then refetches its lists. */
export const useCrudMutations = <TCreate, TUpdate>(
  api: CrudApi<TCreate, TUpdate>,
  queryKey: QueryKey,
  noun: string,
) => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey });

  const create = useMutation({
    mutationFn: api.create,
    onSuccess: () => {
      toast.success(`${noun} created`);
      refresh();
    },
    onError: toastApiError(`Could not create the ${noun.toLowerCase()}`),
  });

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: TUpdate }) => api.update(id, input),
    onSuccess: () => {
      toast.success(`${noun} saved`);
      refresh();
    },
    onError: toastApiError(`Could not save the ${noun.toLowerCase()}`),
  });

  const remove = useMutation({
    mutationFn: api.remove,
    onSuccess: () => {
      toast.success(`${noun} deleted`);
      refresh();
    },
    onError: toastApiError(`Could not delete the ${noun.toLowerCase()}`),
  });

  return { create, update, remove };
};
