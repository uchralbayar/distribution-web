import { CreateAddressOrderRequest } from "../types/create-address-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useCreateAddressOrder = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: ["create-address-order"],
    mutationFn: async (request: CreateAddressOrderRequest) => {
      await warehouseApi.post("/orders/address", request)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] })
    },
    retry: false,
  })
}
