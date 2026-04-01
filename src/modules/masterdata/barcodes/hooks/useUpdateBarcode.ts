import { BarcodesRoutes } from "../api-routes"
import { UpdateBarcodeRequest } from "../types/UpdateBarcodeRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateBarcode(id: string) {
  return useMutation({
    mutationKey: ["update-barcode", id],
    mutationFn: async (request: UpdateBarcodeRequest) => {
      await api.put(BarcodesRoutes.update(id), request)
    },
    retry: false,
  })
}

