import { useQuery } from "@tanstack/react-query";

import { paymentsApi } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";

export const useCollectionStatus = () =>
  useQuery({
    queryKey: FEES_QUERY_KEY.COLLECTION_STATUS,
    queryFn: () => paymentsApi.collectionStatus(),
    select: (response) => response.data.data,
  });
