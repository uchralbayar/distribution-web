import { updateCategory } from "../categories-api"
import { CreateOrUpdateCategoryRequest } from "../types/create-or-update-category-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateCategory = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-category", id],
    mutationFn: (request: CreateOrUpdateCategoryRequest) => updateCategory(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
