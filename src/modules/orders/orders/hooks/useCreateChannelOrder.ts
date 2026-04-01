import { CreateChannelOrderRequest } from "../types/create-channel-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useCreateChannelOrder = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: ["create-channel-order"],
    mutationFn: async (request: CreateChannelOrderRequest) => {
      await warehouseApi.post("/orders/channel", request)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] })
    },
    retry: false,
  })
}
