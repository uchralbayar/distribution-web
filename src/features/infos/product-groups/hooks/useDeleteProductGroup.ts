import { deleteProductGroup } from "../product-groups-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteProductGroup = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-product-group", id],
    mutationFn: () => deleteProductGroup(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
