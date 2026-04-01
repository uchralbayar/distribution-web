import { createUser } from "../users-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateUser = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-user"],
    mutationFn: createUser,
    retry: false,
  })

  return { isPending, mutateAsync }
}
