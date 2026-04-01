import { BarcodesRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const deleteBarcodeAsync = async (id: string) => {
  return await api.delete(BarcodesRoutes.delete(id))
}

export const useDeleteBarcode = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-barcode", id],
    mutationFn: async () => await deleteBarcodeAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
