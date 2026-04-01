import { TransportsApi } from "../../api"
import { CreateTransportRequest } from "../../contracts/CreateTransportRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateTransport() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["create-transport"],
    mutationFn: async (request: CreateTransportRequest) => await TransportsApi.create(request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.all })
    },
    retry: false,
  })
}
