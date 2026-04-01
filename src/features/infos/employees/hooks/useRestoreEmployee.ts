import { restoreEmployeeAsync } from "../employees-api"
import { useMutation } from "@tanstack/react-query"

export const useRestoreEmployee = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-emplyee", id],
    mutationFn: () => restoreEmployeeAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
