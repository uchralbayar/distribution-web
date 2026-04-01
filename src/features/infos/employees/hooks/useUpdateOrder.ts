import { updateEmployeeAsync } from "../employees-api"
import { CreateOrUpdateEmployeeRequest } from "../types/create-or-update-employee-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateEmployee = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-employee", id],
    mutationFn: (request: CreateOrUpdateEmployeeRequest) => updateEmployeeAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
