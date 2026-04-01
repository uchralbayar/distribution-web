import { RegionFilterParams } from "../components/region-list/filters/schema"
import { RegionSummaryResponse } from "../types/RegionSummeryResponse"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetRegions(params: RegionFilterParams) {
  return useQuery({
    queryKey: ["regions", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<RegionSummaryResponse>>("/regions", { params })
      return data
    },
    retry: false,
  })
}
