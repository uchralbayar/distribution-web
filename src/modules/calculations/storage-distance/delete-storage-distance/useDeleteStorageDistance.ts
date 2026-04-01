import { StorageDistancesRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const deleteStorageDistanceAsync = async (id: string) => {
  return await api.delete(StorageDistancesRoutes.delete(id))
}

export const useDeleteStorageDistance = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-storage-distance", id],
    mutationFn: async () => await deleteStorageDistanceAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
