import { CreateStorageRequest } from "../types/CreateStorageRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateStorage() {
  return useMutation({
    mutationKey: ["create-storage"],
    mutationFn: async (request: CreateStorageRequest) => {
      await api.post("/storages", request)
    },
    retry: false,
  })
}
