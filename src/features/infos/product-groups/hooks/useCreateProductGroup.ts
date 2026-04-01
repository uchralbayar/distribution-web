import { createProductGroup } from "../product-groups-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateProductGroup = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-product-group"],
    mutationFn: createProductGroup,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
