import { CreateRegionRequest } from "../types/CreateRegionRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateRegion(id: string) {
  return useMutation({
    mutationKey: ["update-region", id],
    mutationFn: async (request: CreateRegionRequest) => {
      await api.put(`/regions/${id}`, request)
    },
    retry: false,
  })
}
