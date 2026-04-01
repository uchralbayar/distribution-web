import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const deleteOrderItemAsync = async (id: string, itemId: string) => {
  return await warehouseApi.delete(OrdersRoutes.removeItem(id, itemId))
}

export const useDeleteOrderItem = (id: string, itemId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-Order-item", id],
    mutationFn: async () => await deleteOrderItemAsync(id, itemId),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
