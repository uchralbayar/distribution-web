import { DivisionsRoutes } from "../api-routes"
import { DivisionSelectorResponse } from "./division-selector-response"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getForSelector = async () => {
  const { data } = await api.get<DivisionSelectorResponse[]>(DivisionsRoutes.getForSelector())
  return data
}

export const useGetDivisionsForSelector = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-divisions-for-selector"],
    queryFn: async () => {
      return await getForSelector()
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any }
}
