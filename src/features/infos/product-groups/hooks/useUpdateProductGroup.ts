import { updateProductGroup } from "../product-groups-api"
import { CreateOrUpdateProductGroupRequest } from "../types/create-or-update-product-group-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateProductGroup = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-product-group", id],
    mutationFn: (request: CreateOrUpdateProductGroupRequest) => updateProductGroup(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
