import { UsersApi } from "../../api"
import { CreateUserRequest } from "../../contracts/CreateUserRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["create-user"],
    mutationFn: async (request: CreateUserRequest) => await UsersApi.create(request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.all })
    },
    retry: false,
  })
}
