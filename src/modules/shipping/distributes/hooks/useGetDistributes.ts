import { DistributesRoutes } from "../api-routes"
import {
  DistributeFilterParams,
  getDistributeFilterQuery,
} from "../components/distribute-list/distribute-filter/distribute-filter-schema"
import { DistributeResponse } from "../components/distribute-list/distribute-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getDistributesAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<DistributeResponse>>(DistributesRoutes.get(query))
  return data
}

export const useGetDistributes = (params: DistributeFilterParams) => {
  const query = getDistributeFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["distributes", query],
    queryFn: async () => {
      return await getDistributesAsync(query)
    },
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
