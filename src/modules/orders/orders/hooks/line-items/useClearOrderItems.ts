import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const ClearOrderItemsAsync = async (id: string) => {
  return await warehouseApi.delete(OrdersRoutes.clearItems(id))
}

export const useClearOrderItems = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["cear-order-items", id],
    mutationFn: async () => {
      return await ClearOrderItemsAsync(id)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
