import { ChangeWarehouseItemsRequest } from "../../components/order-detail/product-list/change-warehouse-to-selected-items/change-warehouse-items-request"
import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const changeWarehouseToSelectedItems = async (id: string, request: ChangeWarehouseItemsRequest) => {
  return await warehouseApi.put(OrdersRoutes.changeWarehouseToSelectedItems(id), request)
}

export const useChangeWarehouseToSelectedItems = (id: string, refetch: () => void) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["order-items-allocate-warehouse", id],
    mutationFn: async (request: ChangeWarehouseItemsRequest) => {
      await changeWarehouseToSelectedItems(id, request)
    },
    onSuccess: () => {
      refetch()
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
