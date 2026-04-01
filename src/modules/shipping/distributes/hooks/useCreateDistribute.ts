import { CreateDistributeRequest } from "../types/create-distribute-request"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateDistribute() {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: ["create-distribute"],
    mutationFn: async (request: CreateDistributeRequest) => {
      return await api.post("/distributes", request)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["distributes"] })
    },
    retry: false,
  })
}
