import { ChangeWarehouseRequest } from "../../components/order-detail/product-list/change-warehouse/change-warehouse-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const ChangeWarehouseAsync = async (id: string, itemId: string, request: ChangeWarehouseRequest) => {
  return await warehouseApi.put(OrdersRoutes.changeWarehouse(id, itemId), request)
}

export const useChangeWarehouse = (id: string, itemId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["change-warehouse-order-product", id],
    mutationFn: async (request: ChangeWarehouseRequest) => {
      return await ChangeWarehouseAsync(id, itemId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
