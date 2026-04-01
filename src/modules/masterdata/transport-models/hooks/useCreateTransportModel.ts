import { CreateTransportModelRequest } from "../types/CreateTransportModelRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateTransportModel() {
  return useMutation({
    mutationKey: ["create-transport-model"],
    mutationFn: async (request: CreateTransportModelRequest) => {
      await api.post("/transport-models", request)
    },
    retry: false,
  })
}
