import { ShipmentsRoutes } from "../api-routes"
import { ShipmentDetailResponse } from "./shipment-detail-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getShipmentByIdAsync = async (id: string) => {
  const { data } = await api.get<ShipmentDetailResponse>(ShipmentsRoutes.getById(id))
  return data
}

export const useGetShipmentById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-shipment-by-id", id],
    queryFn: async () => await getShipmentByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
