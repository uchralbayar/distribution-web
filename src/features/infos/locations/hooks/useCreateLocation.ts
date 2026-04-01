import { createLocationAsync } from "../locations-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateLocation = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-location"],
    mutationFn: createLocationAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
