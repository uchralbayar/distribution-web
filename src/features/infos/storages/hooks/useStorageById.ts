"use client"

import { getStorageById } from "../apis"
import { IStorage } from "../types/storage"
import { useQuery } from "@tanstack/react-query"

const useStorageById = (id: string) => {
  const { data, isLoading, error } = useQuery<IStorage>({
    queryKey: ["storages", id],
    queryFn: async () => {
      return await getStorageById(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any }
}

export default useStorageById
