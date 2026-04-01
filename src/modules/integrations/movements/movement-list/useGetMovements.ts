import { MovementsRoutes } from "../api-routes"
import { getMovementFilterQuery, MovementFilterParams } from "../movement-filter/movement-filter-schema"
import { MovementResponse } from "./movement-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getMovementsAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<MovementResponse>>(MovementsRoutes.get(query))
  return data
}

export const useGetMovements = (
  params: MovementFilterParams,
  options?: {
    enabled?: boolean
  }
) => {
  const query = getMovementFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-movements", query],
    queryFn: async () => {
      return await getMovementsAsync(query)
    },
    enabled: options?.enabled ?? true,
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
