import { deleteUser } from "../users-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteUser = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-user", id],
    mutationFn: () => deleteUser(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
