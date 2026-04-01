import { restoreCompany } from "../companies-apis"
import { useMutation } from "@tanstack/react-query"

export const useRestoreCompany = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-company", id],
    mutationFn: () => restoreCompany(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
