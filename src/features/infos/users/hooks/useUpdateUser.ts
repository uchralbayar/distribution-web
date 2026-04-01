import { CreateOrUpdateUserRequest } from "../types/create-or-update-user-request"
import { updateUser } from "../users-api"
import { useMutation } from "@tanstack/react-query"

export const useUpdateUser = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-user", id],
    mutationFn: (request: CreateOrUpdateUserRequest) => updateUser(id, request),
    retry: false,
  })

  return { isPending, mutateAsync }
}
