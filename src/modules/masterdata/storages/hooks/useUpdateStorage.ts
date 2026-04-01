import { UpdateStorageRequest } from "../types/UpdateStorageRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateStorage(id: string) {
  return useMutation({
    mutationKey: ["update-storage", id],
    mutationFn: async (request: UpdateStorageRequest) => {
      await api.put(`/storages/${id}`, request)
    },
    retry: false,
  })
}
