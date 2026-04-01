import { TransportsApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRestoreTransport(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["restore-transport", id],
    mutationFn: async () => await TransportsApi.restore(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
