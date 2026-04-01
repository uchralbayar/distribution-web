import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useIntegrateProductById(id: string) {
  return useMutation({
    mutationKey: ["integrate-product-by-id", id],
    mutationFn: async () => {
      await api.put(`/products/${id}/integrate`)
    },
    retry: false,
  })
}
