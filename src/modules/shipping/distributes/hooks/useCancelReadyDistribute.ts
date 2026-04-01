"use client"

import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCancelReadyDistribute(id: string) {
  return useMutation({
    mutationKey: ["distributes", id, "cancel-ready"],
    mutationFn: async () => {
      return await api.put(`/distributes/${id}/cancel-ready`)
    },
    retry: false,
  })
}
