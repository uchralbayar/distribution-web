"use client"

import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useToReadyDistribute(id: string) {
  return useMutation({
    mutationKey: ["distributes", id, "to-ready"],
    mutationFn: async () => {
      return await api.put(`/distributes/${id}/to-ready`)
    },
    retry: false,
  })
}
