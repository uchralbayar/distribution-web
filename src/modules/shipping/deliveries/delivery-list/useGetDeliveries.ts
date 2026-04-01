import { DeliveriesRoutes } from "../api-routes"
import { DeliveryFilterParams, getDeliveryFilterQuery } from "../delivery-filter/delivery-filter-schema"
import { DeliveryResponse } from "./delivery-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getDeliveriesAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<DeliveryResponse>>(DeliveriesRoutes.get(query))
  return data
}

export const useGetDeliveries = (params: DeliveryFilterParams) => {
  const query = getDeliveryFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-deliveries", query],
    queryFn: async () => {
      return await getDeliveriesAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
