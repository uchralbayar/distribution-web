import { deletePointAsync } from "../points-api"
import { useMutation } from "@tanstack/react-query"

export const useDeletePoint = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-point", id],
    mutationFn: () => deletePointAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
