import { MessagesApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useReprocessOutboxMessage(id: string, module: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["reprocess-outbox-message", id, module],
    mutationFn: async () => await MessagesApi.reprocessOutboxMessage(id, module),
    onSuccess: async () => {
      await Promise.all([queryClient.invalidateQueries({ queryKey: keys.all })])
    },
    retry: false,
  })
}
