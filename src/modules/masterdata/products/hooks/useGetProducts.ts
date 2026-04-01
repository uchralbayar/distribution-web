import { GetProductsRequest } from "../types/GetProductsRequest"
import { ProductSummaryResponse } from "../types/ProductSummaryResponse"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetProducts(params: GetProductsRequest) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<ProductSummaryResponse>>("/products", { params })
      return data
    },
    retry: false,
  })
}
