import { UsersApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteUser(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["delete-user", id],
    mutationFn: async () => await UsersApi.delete(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
