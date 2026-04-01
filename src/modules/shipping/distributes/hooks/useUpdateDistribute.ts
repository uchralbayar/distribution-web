import { UpdateDistributeRequest } from "../types/update-distribute-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateDistribute(id: string) {
  return useMutation({
    mutationKey: ["update-distribute", id],
    mutationFn: async (request: UpdateDistributeRequest) => {
      return await api.put(`/distributes/${id}`, request)
    },
    retry: false,
  })
}
