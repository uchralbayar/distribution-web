import { UsersApi } from "../../api"
import { UpdateUserRequest } from "../../contracts/UpdateUserRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateUser(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update-user", id],
    mutationFn: async (request: UpdateUserRequest) => await UsersApi.update(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
