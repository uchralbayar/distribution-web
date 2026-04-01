import { BarcodesRoutes } from "../api-routes"
import { UpdateBarcodeRequest } from "./update-barcode-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateBarcodeAsync = async (id: string, request: UpdateBarcodeRequest) => {
  return await api.put(BarcodesRoutes.update(id), request)
}

export const useUpdateBarcode = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-barcode", id],
    mutationFn: async (request: UpdateBarcodeRequest) => await updateBarcodeAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
