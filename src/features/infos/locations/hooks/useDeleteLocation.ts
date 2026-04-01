import { deleteLocationAsync } from "../locations-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteLocation = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-location", id],
    mutationFn: () => deleteLocationAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
