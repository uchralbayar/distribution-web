import { GoodsReceiptsRoutes } from "../api-routes"
import {
  getGoodsReceiptFilterQuery,
  GoodsReceiptFilterParams,
} from "../goods-receipt-filter/goods-receipt-filter-schama"
import { GoodsReceiptResponse } from "./goods-receipt-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getGoodsReceiptsAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<GoodsReceiptResponse>>(GoodsReceiptsRoutes.get(query))
  return data
}

export const useGetGoodsReceipts = (params: GoodsReceiptFilterParams) => {
  const query = getGoodsReceiptFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-goods-receipts", query],
    queryFn: async () => {
      return await getGoodsReceiptsAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
