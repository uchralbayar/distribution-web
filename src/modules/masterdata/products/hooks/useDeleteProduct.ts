import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useDeleteProduct(id: string) {
  return useMutation({
    mutationKey: ["delete-product", id],
    mutationFn: async () => {
      await api.delete(`/products/${id}`)
    },
    retry: false,
  })
}
