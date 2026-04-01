import { CalculationsRoutes } from "../api-routes"
import {
  getCalculationFilterQuery,
  CalculationFilterParams,
} from "../calculation-filter/calculation-filter-schema"
import { CalculationResponse } from "./calculation-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getCalculationsAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<CalculationResponse>>(CalculationsRoutes.get(query))
  return data
}

export const useGetCalculations = (params: CalculationFilterParams) => {
  const query = getCalculationFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-calculations", query],
    queryFn: async () => {
      return await getCalculationsAsync(query)
    },
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
