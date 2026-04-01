import { OrdersApi } from "../../api"
import { UpdateOrderRequest } from "../../contracts/UpdateOrderRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateOrder(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update-order", id],
    mutationFn: async (request: UpdateOrderRequest) => {
      return await OrdersApi.update(id, request)
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
