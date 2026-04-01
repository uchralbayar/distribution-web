import { PackagesRoutes } from "../api-routes"
import { PackageFilterParams, getPackageFilterQuery } from "../package-filter/package-filter-schema"
import { PackageResponse } from "./package-schema"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getPackagesAsync = async (query?: string) => {
  const { data } = await warehouseApi.get<PagedData<PackageResponse>>(PackagesRoutes.get(query))
  return data
}

export const useGetPackages = (params: PackageFilterParams) => {
  const query = getPackageFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-packages", query],
    queryFn: async () => {
      return await getPackagesAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
