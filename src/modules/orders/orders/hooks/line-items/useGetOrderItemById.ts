import { OrdersRoutes } from "../../api-routes"
import { OrderItemFormData } from "../../components/order-detail/product-list/order-item-forms/order-item-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getOrderItemByIdAsync = async (id: string, itemId: string) => {
  const { data } = await warehouseApi.get<OrderItemFormData>(OrdersRoutes.getByItemId(id, itemId))
  return data
}

export const useGetOrderItemById = (id: string, itemId: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-order-item-by-id", id],
    queryFn: async () => await getOrderItemByIdAsync(id, itemId),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
