import { CreateTransportModelRequest } from "../types/CreateTransportModelRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateTransportModel(id: string) {
  return useMutation({
    mutationKey: ["update-transport-model", id],
    mutationFn: async (request: CreateTransportModelRequest) => {
      await api.put(`/transport-models/${id}`, request)
    },
    retry: false,
  })
}
