import { StorageDistancesRoutes } from "../api-routes"
import { CreateStorageDistanceRequest } from "./create-storage-distance-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const createStorageDistanceAsync = async (request: CreateStorageDistanceRequest) => {
  return await api.post(StorageDistancesRoutes.create, request)
}

export const useCreateStorageDistance = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-storage-distance"],
    mutationFn: createStorageDistanceAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
