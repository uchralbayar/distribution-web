import { InvoicesRoutes } from "../api-routes"
import { InvoiceDetailResponse } from "./invoice-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getInvoiceByIdAsync = async (id: string) => {
  const { data } = await api.get<InvoiceDetailResponse>(InvoicesRoutes.getById(id))
  return data
}

export const useGetInvoiceById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-invoice-by-id", id],
    queryFn: async () => await getInvoiceByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
