import { AddOrderItemRequest } from "../../components/order-detail/product-list/add-order-item/add-order-item-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const AddOrderItemAsync = async (id: string, request: AddOrderItemRequest) => {
  return await warehouseApi.post(OrdersRoutes.addItem(id), request)
}

export const useAddOrderItem = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["add-order-item", id],
    mutationFn: async (request: AddOrderItemRequest) => {
      return await AddOrderItemAsync(id, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
