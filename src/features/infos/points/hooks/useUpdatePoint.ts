import { updatePointAsync } from "../points-api"
import { CreateOrUpdatePointRequest } from "../types/create-or-update-point-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdatePoint = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-point", id],
    mutationFn: (request: CreateOrUpdatePointRequest) => updatePointAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
