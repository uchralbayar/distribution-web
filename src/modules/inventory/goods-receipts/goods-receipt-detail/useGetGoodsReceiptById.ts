import { GoodsReceiptsRoutes } from "../api-routes"
import { GoodsReceiptDetailResponse } from "./goods-receipt-detail-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getGoodsReceiptByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<GoodsReceiptDetailResponse>(GoodsReceiptsRoutes.getById(id))
  return data
}

export const useGetGoodsReceiptById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-goods-receipt-by-id", id],
    queryFn: async () => await getGoodsReceiptByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
