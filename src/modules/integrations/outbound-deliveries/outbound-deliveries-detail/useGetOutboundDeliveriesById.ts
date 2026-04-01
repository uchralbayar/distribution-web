import { OutboundDeliveriesRoutes } from "../api-routes"
import { OutboundDeliveriesDetailResponse } from "./outbound-deliveries-detail-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getOutboundDeliveriesByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<OutboundDeliveriesDetailResponse>(
    OutboundDeliveriesRoutes.getById(id)
  )
  return data
}

export const useGetOutboundDeliveriesById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-outbound-deliveries-by-id", id],
    queryFn: async () => await getOutboundDeliveriesByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
