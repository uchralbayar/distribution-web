import { UpdateChannelOrderRequest } from "../types/update-channel-order-request"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export const useUpdateChannelOrder = (id: string) => {
  return useMutation({
    mutationKey: ["update-channel-order", id],
    mutationFn: async (request: UpdateChannelOrderRequest) => {
      await warehouseApi.put(`/orders/channel/${id}`, request)
    },
    retry: false,
  })
}
