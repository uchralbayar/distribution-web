import { BarcodesRoutes } from "../api-routes"
import { BarcodeResponse } from "../types/BarcodeResponse"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetBarcodeById(id: string) {
  return useQuery({
    queryKey: ["barcodes", id],
    queryFn: async () => {
      const { data } = await api.get<BarcodeResponse>(BarcodesRoutes.getById(id))
      return data
    },
    retry: false,
  })
}

