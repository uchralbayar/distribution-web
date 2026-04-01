import { GoodsReceiptsRoutes } from "../api-routes"
import {
  getGoodsReceiptFilterQuery,
  GoodsReceiptFilterParams,
} from "../goods-receipt-filter/goods-receipt-filter-schama"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const getExportGoodsReceiptsAsync = async (query?: string) => {
  const response = await warehouseApi.get(GoodsReceiptsRoutes.getExport(query), { responseType: "blob" })
  return response
}

export const useGetExportGoodsReceipts = (params: GoodsReceiptFilterParams) => {
  const query = getGoodsReceiptFilterQuery(params, "api")

  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-export-goods-receipts", params],
    mutationFn: async () => {
      return await getExportGoodsReceiptsAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}
