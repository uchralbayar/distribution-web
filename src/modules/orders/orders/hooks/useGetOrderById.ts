import { OrderResponse } from "../components/order-detail/order-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

export function useGetOrderById(id: string) {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: async () => {
      const { data } = await warehouseApi.get<OrderResponse>(`/orders/${id}`)
      return data
    },
    retry: false,
  })
}
