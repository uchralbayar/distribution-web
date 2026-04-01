import { MovementsRoutes } from "../api-routes"
import { MovementDetailResponse } from "./movement-detail-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getMovementByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<MovementDetailResponse>(MovementsRoutes.getById(id))
  return data
}

export const useGetMovementById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-movement-by-id", id],
    queryFn: async () => await getMovementByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
