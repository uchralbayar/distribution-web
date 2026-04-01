import { __Entities__Api } from "../../api"
import { Update__Entity__Request } from "../../contracts/Update__Entity__Request"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdate__Entity__(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update-__entity_singular__", id],
    mutationFn: async (request: Update__Entity__Request) => await __Entities__Api.update(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}

