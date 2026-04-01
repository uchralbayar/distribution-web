import { OrdersApi } from "../../api"
import { CreateOrderRequest } from "../../contracts/CreateOrderRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["create-order"],
    mutationFn: async (request: CreateOrderRequest) => {
      return await OrdersApi.create(request)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.all })
    },
    retry: false,
  })
}
