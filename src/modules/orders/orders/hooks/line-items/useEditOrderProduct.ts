import { EditOrderItemRequest } from "../../components/order-detail/product-list/edit-order-item/edit-order-item-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const EditOrderItemAsync = async (id: string, itemId: string, request: EditOrderItemRequest) => {
  return await warehouseApi.put(OrdersRoutes.editItem(id, itemId), request)
}

export const useEditOrderItem = (id: string, itemId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["edit-order-item", id],
    mutationFn: async (request: EditOrderItemRequest) => {
      return await EditOrderItemAsync(id, itemId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
