import { CustomersRoutes } from "../api-routes"
import { CustomerDetailResponse } from "./customer-detail-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getCustomerByIdAsync = async (id: string) => {
  const { data } = await api.get<CustomerDetailResponse>(CustomersRoutes.getById(id))
  return data
}

export const useGetCustomerById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-customer-by-id", id],
    queryFn: async () => await getCustomerByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
