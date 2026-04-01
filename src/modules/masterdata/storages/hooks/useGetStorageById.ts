import { StorageResponse } from "../types/StorageResponse"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetStorageById(id: string) {
  return useQuery({
    queryKey: ["storages", id],
    queryFn: async () => {
      const { data } = await api.get<StorageResponse>(`/storages/${id}`)
      return data
    },
    retry: false,
  })
}
