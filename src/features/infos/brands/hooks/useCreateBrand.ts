import { createBrand } from "../brands-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateBrand = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-brand"],
    mutationFn: createBrand,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
