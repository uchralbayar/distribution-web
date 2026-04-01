import { OrdersRoutes } from "../api-routes"
import { DeleteOrderRequest } from "../types/delete-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const deleteOrderAsync = async (id: string, request: DeleteOrderRequest) => {
  return await warehouseApi.put(OrdersRoutes.delete(id), request)
}

export const useDeleteOrder = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-order", id],
    mutationFn: async (request: DeleteOrderRequest) => {
      return await deleteOrderAsync(id, request)
    },
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
