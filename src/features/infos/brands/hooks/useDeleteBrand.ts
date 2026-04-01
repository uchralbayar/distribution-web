import { deleteBrand } from "../brands-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteBrand = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-brand", id],
    mutationFn: () => deleteBrand(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
