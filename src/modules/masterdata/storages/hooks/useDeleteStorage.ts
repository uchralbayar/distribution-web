import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteStorage(id: string) {
  return useMutation({
    mutationKey: ["delete-storage", id],
    mutationFn: async () => {
      await api.delete(`/storages/${id}`)
    },
    retry: false,
  })
}
