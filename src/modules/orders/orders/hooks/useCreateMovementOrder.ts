import { CreateMovementOrderRequest } from "../types/create-movement-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useCreateMovementOrder = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: ["create-movement-order"],
    mutationFn: async (request: CreateMovementOrderRequest) => {
      await warehouseApi.post("/orders/movement", request)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] })
    },
    retry: false,
  })
}
