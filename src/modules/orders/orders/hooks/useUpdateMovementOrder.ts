import { UpdateMovementOrderRequest } from "../types/update-movement-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export const useUpdateMovementOrder = (id: string) => {
  return useMutation({
    mutationKey: ["update-movement-order", id],
    mutationFn: async (request: UpdateMovementOrderRequest) => {
      await warehouseApi.put(`/orders/movement/${id}`, request)
    },
    retry: false,
  })
}
