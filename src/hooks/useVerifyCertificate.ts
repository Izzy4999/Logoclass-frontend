import { useQuery } from "@tanstack/react-query";

import { certificateVerifyApi } from "@/api/academy";
import { ACADEMY_QUERY_KEY } from "@/lib/academy";

export const useVerifyCertificate = (code: string) =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.verify(code),
    queryFn: () => certificateVerifyApi.verify(code),
    enabled: code.length > 0,
    select: (response) => response.data.data,
    retry: false,
  });
