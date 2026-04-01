import { deleteCategory } from "../categories-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteCategory = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-category", id],
    mutationFn: () => deleteCategory(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
