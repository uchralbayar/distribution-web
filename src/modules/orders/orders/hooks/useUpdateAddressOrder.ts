import { UpdateAddressOrderRequest } from "../types/update-address-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export const useUpdateAddressOrder = (id: string) => {
  return useMutation({
    mutationKey: ["update-address-order", id],
    mutationFn: async (request: UpdateAddressOrderRequest) => {
      await warehouseApi.put(`/orders/address/${id}`, request)
    },
    retry: false,
  })
}
