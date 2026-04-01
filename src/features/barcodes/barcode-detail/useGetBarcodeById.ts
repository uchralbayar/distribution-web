import { BarcodesRoutes } from "../api-routes"
import { BarcodeDetailResponse } from "./barcode-detail-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getBarcodeByIdAsync = async (id: string) => {
  const { data } = await api.get<BarcodeDetailResponse>(BarcodesRoutes.getById(id))
  return data
}

export const useGetBarcodeById = (id: string) => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-barcode-by-id", id],
    queryFn: async () => await getBarcodeByIdAsync(id),
    retry: false,
  })

  return { data: data!, isLoading: isLoading || isFetching, error: error as any, refetch }
}
