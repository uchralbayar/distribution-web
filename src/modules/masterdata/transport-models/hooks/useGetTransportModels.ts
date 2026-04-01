import { GetTransportModelsRequest } from "../types/GetTransportModelsRequest"
import { TransportModelSummaryResponse } from "../types/TransportModelSummeryResponse"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetTransportModels(params: GetTransportModelsRequest) {
  return useQuery({
    queryKey: ["transport-models", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<TransportModelSummaryResponse>>("/transport-models", {
        params,
      })
      return data
    },
    retry: false,
  })
}
