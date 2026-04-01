import { CustomerFilterParams } from "../components/customer-list/filters/schema"
import { CustomerSummaryResponse } from "../types/CustomerSummaryResponse"
import { CustomersRoutes } from "../api-routes"
import { CustomersKeys } from "../keys"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetCustomers(params: CustomerFilterParams) {
  return useQuery({
    queryKey: CustomersKeys.query.list(params),
    queryFn: async () => {
      const { data } = await api.get<PagedData<CustomerSummaryResponse>>(CustomersRoutes.get(), { params })
      return data
    },
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    retry: false,
  })
}
