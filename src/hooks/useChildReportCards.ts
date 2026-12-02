import { useMutation, useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";

export const useChildReportCards = (studentId: string) =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.reportCards(studentId),
    queryFn: () => parentPortalApi.reportCards(studentId),
    select: (response) => response.data.data,
  });

export const useDownloadChildReportCard = (studentId: string) =>
  useMutation({
    mutationFn: async ({ reportId, fileName }: { reportId: string; fileName: string }) =>
      saveBlob((await parentPortalApi.reportCardPdf(studentId, reportId)).data, fileName),
    onError: toastApiError("Could not download the report card"),
  });
