import { StorageDistancesRoutes } from "../api-routes"
import { IStorageDistance } from "./storage-distance"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getStorageDistanceByIdAsync = async (id: string) => {
  const { data } = await api.get<IStorageDistance>(StorageDistancesRoutes.getById(id))
  return data
}

export const useGetStorageDistanceById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-storage-distance-by-id", id],
    queryFn: async () => await getStorageDistanceByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
