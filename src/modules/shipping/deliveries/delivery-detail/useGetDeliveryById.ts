import { DeliveriesRoutes } from "../api-routes"
import { DeliveryDetailResponse } from "./delivery-detail-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getDeliveryByIdAsync = async (id: string) => {
  const { data } = await api.get<DeliveryDetailResponse>(DeliveriesRoutes.getById(id))
  return data
}

export const useGetDeliveryById = (id: string) => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-delivery-by-id", id],
    queryFn: async () => await getDeliveryByIdAsync(id),
    retry: false,
  })

  return { data: data!, isLoading: isLoading || isFetching, error: error as any, refetch }
}
