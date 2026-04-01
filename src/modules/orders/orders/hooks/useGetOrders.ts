import { OrderResponse } from "../components/order-list/order-schema"
import { GetOrdersRequest } from "../types/get-orders-request"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetOrders(params: GetOrdersRequest) {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: async () => {
      const { data } = await warehouseApi.get<PagedData<OrderResponse>>("/orders", { params })
      return data
    },
  })
}
