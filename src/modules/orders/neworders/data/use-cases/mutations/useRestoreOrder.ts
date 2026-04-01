import { OrdersApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRestoreOrder(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["restore-order", id],
    mutationFn: async () => {
      return await OrdersApi.restore(id)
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
