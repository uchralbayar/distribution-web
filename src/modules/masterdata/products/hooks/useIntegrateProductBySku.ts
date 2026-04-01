import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useIntegrateProductBySku() {
  return useMutation({
    mutationKey: ["integrate-product-by-sku"],
    mutationFn: async (sku: string) => {
      await api.put(`/products/integrate-by-sku/${sku}`)
    },
    retry: false,
  })
}
