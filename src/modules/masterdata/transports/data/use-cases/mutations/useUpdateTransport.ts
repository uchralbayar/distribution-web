import { TransportsApi } from "../../api"
import { UpdateTransportRequest } from "../../contracts/UpdateTransportRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateTransport(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update-transport", id],
    mutationFn: async (request: UpdateTransportRequest) => await TransportsApi.update(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
