import { DivisionsRoutes } from "../api-routes"
import { DivisionResponse } from "./division-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getDivisionByIdAsync = async (id: string) => {
  const { data } = await api.get<DivisionResponse>(DivisionsRoutes.getById(id))
  return data
}

export const useGetDivisionById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-Division-by-id", id],
    queryFn: async () => await getDivisionByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
