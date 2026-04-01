import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"
import { BarcodesRoutes } from "../api-routes"

export function useDeleteBarcode(id: string) {
  return useMutation({
    mutationKey: ["delete-barcode", id],
    mutationFn: async () => {
      await api.delete(BarcodesRoutes.delete(id))
    },
    retry: false,
  })
}
