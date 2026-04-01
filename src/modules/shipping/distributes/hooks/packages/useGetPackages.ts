import { DistributesRoutes } from "../../api-routes"
import {
  DistributePackagesFilterParams,
  getDistributePackagesFilterQuery,
} from "../../components/distribute-detail/allocate-package-list/filters/distribute-packages-filter-schema"
import { PackageResponse } from "../../components/distribute-detail/package-list/package-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getDistributePackagesAsync = async (distributeId: string, query?: string) => {
  const { data } = await api.get<PagedData<PackageResponse>>(
    DistributesRoutes.getPackages(distributeId, query)
  )
  return data
}

export const useGetDistributePackages = (distributeId: string, params: DistributePackagesFilterParams) => {
  const query = getDistributePackagesFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-distribute-packages", distributeId],
    queryFn: async () => {
      return await getDistributePackagesAsync(distributeId, query)
    },
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
