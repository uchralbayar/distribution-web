import { createPointAsync } from "../points-api"
import { useMutation } from "@tanstack/react-query"

export const useCreatePoint = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-point"],
    mutationFn: createPointAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
