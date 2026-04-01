import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteDistribute(id: string) {
  return useMutation({
    mutationKey: ["delete-distribute", id],
    mutationFn: async () => {
      return await api.delete(`/distributes/${id}`)
    },
    retry: false,
  })
}
