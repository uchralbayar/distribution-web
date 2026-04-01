import { CustomersRoutes } from "../api-routes"
import { CustomersKeys } from "../keys"
import { CustomerResponse } from "../types/CustomerResponse"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetCustomerById(id: string) {
  return useQuery({
    queryKey: CustomersKeys.query.detail(id),
    queryFn: async () => {
      const { data } = await api.get<CustomerResponse>(CustomersRoutes.getById(id))
      return data
    },
    enabled: !!id,
    staleTime: 60_000,
    retry: false,
  })
}

