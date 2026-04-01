import { SaleOrdersRoutes } from "../api-routes"
import { SaleOrderDetailResponse } from "./sale-order-detail-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getSapSaleOrderByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<SaleOrderDetailResponse>(SaleOrdersRoutes.getById(id))
  return data
}

export const useGetSapSaleOrderById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-sap-sale-order-by-id", id],
    queryFn: async () => await getSapSaleOrderByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
