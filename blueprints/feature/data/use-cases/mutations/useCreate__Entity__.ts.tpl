import { __Entities__Api } from "../../api"
import { Create__Entity__Request } from "../../contracts/Create__Entity__Request"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreate__Entity__() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["create-__entity_singular__"],
    mutationFn: async (request: Create__Entity__Request) => await __Entities__Api.create(request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.all })
    },
    retry: false,
  })
}

