import { CalculationsRoutes } from "../api-routes"
import { CalculationResponse } from "./calculation-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getCalculationByIdAsync = async (id: string) => {
  const { data } = await api.get<CalculationResponse>(CalculationsRoutes.getById(id))
  return data
}

export const useGetCalculationById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-calculation-by-id", id],
    queryFn: async () => await getCalculationByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
