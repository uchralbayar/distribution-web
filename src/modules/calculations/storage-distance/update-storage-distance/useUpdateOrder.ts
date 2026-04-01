import { StorageDistancesRoutes } from "../api-routes"
import { UpdateStorageDistanceRequest } from "./update-storage-distance-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateStorageDistanceAsync = async (id: string, request: UpdateStorageDistanceRequest) => {
  return await api.put(StorageDistancesRoutes.update(id), request)
}

export const useUpdateStorageDistance = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-storage-distance", id],
    mutationFn: async (request: UpdateStorageDistanceRequest) =>
      await updateStorageDistanceAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
