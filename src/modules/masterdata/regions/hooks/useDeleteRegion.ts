import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteRegion(id: string) {
  return useMutation({
    mutationKey: ["delete-region", id],
    mutationFn: async () => {
      await api.delete(`/regions/${id}`)
    },
    retry: false,
  })
}
