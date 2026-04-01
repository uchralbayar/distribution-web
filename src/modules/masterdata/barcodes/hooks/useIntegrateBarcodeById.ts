import { BarcodesRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useIntegrateBarcodeById(id: string) {
  return useMutation({
    mutationKey: ["integrate-barcode-by-id", id],
    mutationFn: async () => {
      await api.put(BarcodesRoutes.integrateByCode(id))
    },
    retry: false,
  })
}
