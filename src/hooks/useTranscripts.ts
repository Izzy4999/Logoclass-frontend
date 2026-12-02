import { useQuery } from "@tanstack/react-query";

import { transcriptsApi } from "@/api/academic-records";
import { ACADEMIC_RECORDS_QUERY_KEY } from "@/lib/academic-records";

/** A student's issued transcripts for staff, or the caller's own when no student is given. */
export const useTranscripts = (studentId?: string) =>
  useQuery({
    queryKey: studentId ? ACADEMIC_RECORDS_QUERY_KEY.transcripts(studentId) : ACADEMIC_RECORDS_QUERY_KEY.MY_TRANSCRIPTS,
    queryFn: () => (studentId ? transcriptsApi.list(studentId) : transcriptsApi.mine()),
    select: (response) => response.data.data,
  });

export const useTranscript = (id: string | undefined) =>
  useQuery({
    queryKey: ACADEMIC_RECORDS_QUERY_KEY.transcript(id ?? ""),
    queryFn: () => transcriptsApi.get(id ?? ""),
    enabled: Boolean(id),
    select: (response) => response.data.data,
    staleTime: Infinity,
  });
