import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteEmployee(id: string) {
  return useMutation({
    mutationKey: ["delete-employee", id],
    mutationFn: async () => {
      await api.delete(`/employees/${id}`)
    },
    retry: false,
  })
}
