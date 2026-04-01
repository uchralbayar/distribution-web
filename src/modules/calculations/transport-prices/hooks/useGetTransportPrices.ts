import { keys, TransportPricesRoutes } from "../api-routes"
import { TransportPriceFilterParams } from "../components/transport-price-list/filters/schema"
import { TransportPriceResponse } from "../types/response"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getTransportPricesAsync = async (params?: TransportPriceFilterParams) => {
  const { data } = await api.get<PagedData<TransportPriceResponse>>(TransportPricesRoutes.get(), {
    params: params ?? {},
  })
  return data
}

export const useGetTransportPrices = (params?: TransportPriceFilterParams) => {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: [...keys.list, params],
    queryFn: async () => await getTransportPricesAsync(params),
    retry: false,
  })
  return { data, isLoading: isPending, error: error as any, refetch }
}
