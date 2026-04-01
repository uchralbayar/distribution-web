import { createCategory } from "../categories-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateCategory = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-category"],
    mutationFn: createCategory,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
