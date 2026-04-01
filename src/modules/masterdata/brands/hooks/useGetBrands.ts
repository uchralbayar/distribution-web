import { BrandFilterParams } from "../components/brand-list/filters/schema"
import { BrandSummaryResponse } from "../types/BrandSummeryResponse"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetBrands(params: BrandFilterParams) {
  return useQuery({
    queryKey: ["brands", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<BrandSummaryResponse>>("/brands", { params })
      return data
    },
    retry: false,
  })
}
