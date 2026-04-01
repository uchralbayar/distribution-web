import { __Entities__Api } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRestore__Entity__(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["restore-__entity_singular__", id],
    mutationFn: async () => await __Entities__Api.restore(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}

