import { ShipmentsRoutes } from "../api-routes"
import { ShipmentFilterParams, getShipmentFilterQuery } from "../shipment-filter/shipment-filter-schema"
import { ShipmentResponse } from "./shipment-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getShipmentsAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<ShipmentResponse>>(ShipmentsRoutes.get(query))
  return data
}

export const useGetShipments = (params: ShipmentFilterParams) => {
  const query = getShipmentFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-shipments", query],
    queryFn: async () => {
      return await getShipmentsAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
