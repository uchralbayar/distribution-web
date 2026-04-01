import { SaleOrdersRoutes } from "../api-routes"
import {
  getSaleOrderFilterQuery,
  SaleOrderFilterParams,
} from "../sale-order-filter/sale-order-filter-schema"
import { SapSaleOrderResponse } from "./sale-order-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getSapSaleOrdersAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<SapSaleOrderResponse>>(SaleOrdersRoutes.get(query))
  return data
}

export const useGetSapSaleOrders = (params: SaleOrderFilterParams) => {
  const query = getSaleOrderFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-sap-integration-sale-orders", query],
    queryFn: async () => {
      return await getSapSaleOrdersAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
