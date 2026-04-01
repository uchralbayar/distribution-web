import { OrdersApi } from "../../api"
import { DeleteOrderRequest } from "../../contracts/DeleteOrderRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteOrder(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["delete-order", id],
    mutationFn: async (request: DeleteOrderRequest) => {
      return await OrdersApi.delete(id, request)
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
