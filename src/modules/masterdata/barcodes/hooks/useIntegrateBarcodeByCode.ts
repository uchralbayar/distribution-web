import { BarcodesRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useIntegrateBarcodeByCode() {
  return useMutation({
    mutationKey: ["integrate-barcode-by-code"],
    mutationFn: async (code: string) => {
      await api.put(BarcodesRoutes.integrateByCode(code))
    },
    retry: false,
  })
}
