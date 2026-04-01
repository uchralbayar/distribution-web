import { restoreUser } from "../users-api"
import { useMutation } from "@tanstack/react-query"

export const useRestoreUser = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-user", id],
    mutationFn: () => restoreUser(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
