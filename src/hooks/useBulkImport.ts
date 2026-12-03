import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { importsApi } from "@/api/imports";
import { toastApiError } from "@/lib/api-error";
import { IMPORTED_LIST_KEYS } from "@/lib/imports";
import { importsPath } from "@/lib/setup-target";
import { useSetupTarget } from "@/hooks/useSetupTarget";
import { toast } from "@/lib/toast";
import type { ApiError } from "@/types/api";
import type { ImportKind } from "@/types/import";

const PERCENT = 100;

/** Check, then import the same file: the server re-checks it and writes all rows or none. */
export const useBulkImport = (kind: ImportKind) => {
  const queryClient = useQueryClient();
  const target = useSetupTarget();
  const [file, setFile] = useState<File | null>(null);
  const [uploaded, setUploaded] = useState(0);

  const check = useMutation({
    mutationFn: (chosen: File) => importsApi.check(importsPath(target, kind, "/check"), chosen).then((res) => res.data.data),
    onMutate: (chosen) => setFile(chosen),
    onError: toastApiError("Could not check the file"),
  });

  const run = useMutation({
    mutationFn: (chosen: File) =>
      importsApi
        .run(importsPath(target, kind), chosen, (event) => setUploaded(event.total ? Math.round((event.loaded / event.total) * PERCENT) : 0))
        .then((res) => res.data.data),
    onSuccess: ({ created }) => {
      toast.success("Import complete", `${created} ${kind} imported.`);
      // Not awaited: the summary shows at once while the lists refresh behind it.
      void queryClient.invalidateQueries({ queryKey: IMPORTED_LIST_KEYS[kind] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toastApiError("Nothing was imported")(error);
      if (file) check.mutate(file);
    },
  });

  const reset = (): void => {
    setFile(null);
    setUploaded(0);
    check.reset();
    run.reset();
  };

  return { file, uploaded, check, run, reset };
};
