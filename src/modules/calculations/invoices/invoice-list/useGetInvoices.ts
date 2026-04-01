import { InvoicesRoutes } from "../api-routes"
import { getInvoiceFilterQuery, InvoiceFilterParams } from "../invoice-filter/invoice-filter-schema"
import { InvoiceResponse } from "./invoice-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getInvoicesAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<InvoiceResponse>>(InvoicesRoutes.get(query))
  return data
}

export const useGetInvoices = (params: InvoiceFilterParams) => {
  const query = getInvoiceFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-invoices", query],
    queryFn: async () => {
      return await getInvoicesAsync(query)
    },
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
