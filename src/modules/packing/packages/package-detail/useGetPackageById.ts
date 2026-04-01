import { PackagesRoutes } from "../api-routes"
import { PackageResponse } from "./package-scheme"
import warehouseApi from "@/lib/warehouse-api"
import { useQuery } from "@tanstack/react-query"

const getPackageByIdAsync = async (id: string) => {
  const { data } = await warehouseApi.get<PackageResponse>(PackagesRoutes.getById(id))
  return data
}

export const useGetPackageById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-package-by-id", id],
    queryFn: async () => await getPackageByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
