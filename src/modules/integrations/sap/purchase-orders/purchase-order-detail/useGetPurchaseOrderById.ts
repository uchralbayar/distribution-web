import { PurchaseOrdersRoutes } from "../api-routes"
import { PurchaseOrderDetailResponse } from "./purchase-order-detail-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getPurchaseOrderByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<PurchaseOrderDetailResponse>(PurchaseOrdersRoutes.getById(id))
  return data
}

export const useGetPurchaseOrderById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-purchase-order-by-id", id],
    queryFn: async () => await getPurchaseOrderByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
