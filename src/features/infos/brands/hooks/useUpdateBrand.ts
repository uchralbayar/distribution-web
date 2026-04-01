import { updateBrand } from "../brands-api"
import { CreateOrUpdateBrandRequest } from "../types/create-or-update-brand-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateBrand = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-brand", id],
    mutationFn: (request: CreateOrUpdateBrandRequest) => updateBrand(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
