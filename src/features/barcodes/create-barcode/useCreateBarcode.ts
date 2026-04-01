import { BarcodesRoutes } from "../api-routes"
import { CreateBarcodeRequest } from "./create-barcode-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const createBarcodeAsync = async (request: CreateBarcodeRequest) => {
  return await api.post(BarcodesRoutes.create, request)
}

export const useCreateBarcode = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-barcode"],
    mutationFn: createBarcodeAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
