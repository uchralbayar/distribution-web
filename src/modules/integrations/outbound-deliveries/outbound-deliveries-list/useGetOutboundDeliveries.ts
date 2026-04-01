import { OutboundDeliveriesRoutes } from "../api-routes"
import {
  getOutboundDeliveriesFilterQuery,
  OutboundDeliveriesFilterParams,
} from "../outbound-deliveries-filter/outbound-deliveries-filter-schema"
import { OutboundDeliveriesResponse } from "./outbound-deliveries-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getOutboundDeliveriesAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<OutboundDeliveriesResponse>>(
    OutboundDeliveriesRoutes.get(query)
  )
  return data
}

export const useGetOutboundDeliveries = (params: OutboundDeliveriesFilterParams) => {
  const query = getOutboundDeliveriesFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-outbound-deliveries", query],
    queryFn: async () => {
      return await getOutboundDeliveriesAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
