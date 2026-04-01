import { BarcodesRoutes } from "../api-routes"
import { CreateBarcodeRequest } from "../types/CreateBarcodeRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateBarcode() {
  return useMutation({
    mutationKey: ["create-barcode"],
    mutationFn: async (request: CreateBarcodeRequest) => {
      await api.post(BarcodesRoutes.create(), request)
    },
    retry: false,
  })
}

