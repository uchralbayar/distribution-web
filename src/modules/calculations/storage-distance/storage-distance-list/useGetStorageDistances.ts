"use client"

import { StorageDistancesRoutes } from "../api-routes"
import { IStorageDistance } from "./storage-distance"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const StorageDistancesAsync = async () => {
  const { data } = await api.get<IStorageDistance[]>(StorageDistancesRoutes.get())
  return data
}

const useGetStorageDistances = () => {
  const { data, isLoading, error, refetch } = useQuery<IStorageDistance[]>({
    queryKey: ["storage-distances"],
    queryFn: async () => {
      return await StorageDistancesAsync()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetStorageDistances
