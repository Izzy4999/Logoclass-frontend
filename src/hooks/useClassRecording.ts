import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { liveClassesApi } from "@/api/live-classes";
import { RECORDING_IN_PROGRESS, RECORDING_POLL_MS, RECORDING_QUERY_KEY } from "@/lib/recording";

const HTTP_NOT_FOUND = 404;

/** A live class's recording; refreshes on its own while the video or audio is still being prepared. */
export const useClassRecording = (liveClassId: string) => {
  const query = useQuery({
    queryKey: RECORDING_QUERY_KEY(liveClassId),
    queryFn: () => liveClassesApi.getRecording(liveClassId),
    select: (response) => response.data.data,
    retry: false,
    refetchInterval: (q) => {
      const status = q.state.data?.data.data.status;
      return status && RECORDING_IN_PROGRESS.includes(status) ? RECORDING_POLL_MS : false;
    },
  });
  const notRecorded = isAxiosError(query.error) && query.error.response?.status === HTTP_NOT_FOUND;
  return { ...query, notRecorded };
};
