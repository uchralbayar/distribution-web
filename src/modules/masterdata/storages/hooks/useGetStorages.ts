import { StorageFilterParams } from "../components/storage-list/filters/schema"
import { StorageSummaryResponse } from "../types/StorageSummaryResponse"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetStorages(params: StorageFilterParams) {
  return useQuery({
    queryKey: ["storages", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<StorageSummaryResponse>>("/storages", { params })
      return data
    },
    retry: false,
  })
}
