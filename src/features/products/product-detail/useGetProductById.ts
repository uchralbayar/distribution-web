import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"
import { ProductDetailResponse } from "./product-detail-schema"
import { ProductsRoutes } from "../api-routes"

const getProductByIdAsync = async (id: string) => {
  const { data } = await api.get<ProductDetailResponse>(ProductsRoutes.getById(id))
  return data
}

export const useGetProductById = (id: string) => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-product-by-id", id],
    queryFn: async () => await getProductByIdAsync(id),
    retry: false,
  })

  return { data: data!, isLoading: isLoading || isFetching, error: error as any, refetch }
}
