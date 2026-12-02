import { useMutation } from "@tanstack/react-query";

import { termReportsApi } from "@/api/results";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import type { ClassTermKey } from "@/types/result";

export const useDownloadReportCards = () => {
  const one = useMutation({
    mutationFn: async ({ reportId, fileName }: { reportId: string; fileName: string }) =>
      saveBlob((await termReportsApi.pdf(reportId)).data, fileName),
    onError: toastApiError("Could not download the report card"),
  });
  const wholeClass = useMutation({
    mutationFn: async ({ key, fileName }: { key: ClassTermKey; fileName: string }) =>
      saveBlob((await termReportsApi.classPdf(key)).data, fileName),
    onError: toastApiError("Could not download the class's report cards"),
  });
  return { one, wholeClass };
};
