import { CreateRegionRequest } from "../types/CreateRegionRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateRegion() {
  return useMutation({
    mutationKey: ["create-region"],
    mutationFn: async (request: CreateRegionRequest) => {
      await api.post("/regions", request)
    },
    retry: false,
  })
}
