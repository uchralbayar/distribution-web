import { createEmployeeAsync } from "../employees-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateEmployee = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-employee"],
    mutationFn: createEmployeeAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
