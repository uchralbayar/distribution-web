import { deleteEmployeeAsync } from "../employees-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteEmployee = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-employee", id],
    mutationFn: () => deleteEmployeeAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
