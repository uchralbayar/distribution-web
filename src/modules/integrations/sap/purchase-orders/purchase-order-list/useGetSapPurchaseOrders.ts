import { PurchaseOrdersRoutes } from "../api-routes"
import {
  getPurchaseOrderFilterQuery,
  PurchaseOrderFilterParams,
} from "../purchase-order-filter/purchase-order-filter-schema"
import { PurchaseOrderResponse } from "./purchase-order-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getSapPurchaseOrdersAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<PurchaseOrderResponse>>(PurchaseOrdersRoutes.get(query))
  return data
}

export const useGetSapPurchaseOrders = (params: PurchaseOrderFilterParams) => {
  const query = getPurchaseOrderFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-sap-integration-purchase-orders", query],
    queryFn: async () => {
      return await getSapPurchaseOrdersAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
