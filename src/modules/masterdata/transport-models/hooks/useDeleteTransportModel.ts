import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteTransportModel(id: string) {
  return useMutation({
    mutationKey: ["delete-transport-model", id],
    mutationFn: async () => {
      await api.delete(`/transport-models/${id}`)
    },
    retry: false,
  })
}
