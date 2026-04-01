import { DivisionsRoutes } from "../api-routes"
import { DivisionByCustomerResponse } from "./division-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const getDivisionByCustomerIdAsync = async (id: string) => {
  const { data } = await api.get<DivisionByCustomerResponse>(DivisionsRoutes.getByCutomerId(id))
  return data
}

export const useGetDivisionByCustomerId = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-division-by-customer-id", id],
    queryFn: async () => await getDivisionByCustomerIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
