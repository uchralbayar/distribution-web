import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useRestoreEmployee(id: string) {
  return useMutation({
    mutationKey: ["restore-emplyee", id],
    mutationFn: async () => {
      await api.put(`/employees/${id}/restore`)
    },
    retry: false,
  })
}
