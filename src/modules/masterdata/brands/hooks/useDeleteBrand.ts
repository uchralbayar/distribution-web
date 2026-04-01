import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteBrand(id: string) {
  return useMutation({
    mutationKey: ["delete-brand", id],
    mutationFn: async () => {
      await api.delete(`/brands/${id}`)
    },
    retry: false,
  })
}
