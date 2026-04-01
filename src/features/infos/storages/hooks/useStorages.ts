"use client"

import { getStorages } from "../apis"
import { IStorage } from "../types/storage"
import { useQuery } from "@tanstack/react-query"

const useGetStorages = () => {
  const { data, isLoading, error, refetch } = useQuery<IStorage[]>({
    queryKey: ["storages"],
    queryFn: async () => {
      return await getStorages()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetStorages
