import { UsersApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRestoreUser(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["restore-user", id],
    mutationFn: async () => await UsersApi.restore(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
