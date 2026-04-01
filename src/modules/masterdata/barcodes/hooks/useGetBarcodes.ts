import { BarcodeSummaryResponse } from "../types/BarcodeSummaryResponse"
import { GetBarcodesRequest } from "../types/GetBarcodesRequest"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { BarcodesRoutes } from "../api-routes"

export function useGetBarcodes(params: GetBarcodesRequest) {
  return useQuery({
    queryKey: ["barcodes", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<BarcodeSummaryResponse>>(BarcodesRoutes.get(), { params })
      return data
    },
    placeholderData: keepPreviousData,
    retry: false,
  })
}
