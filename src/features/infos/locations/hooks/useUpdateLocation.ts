import { updateLocationAsync } from "../locations-api"
import { CreateOrUpdateLocationRequest } from "../types/create-or-update-location-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateLocation = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-location", id],
    mutationFn: (request: CreateOrUpdateLocationRequest) => updateLocationAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
