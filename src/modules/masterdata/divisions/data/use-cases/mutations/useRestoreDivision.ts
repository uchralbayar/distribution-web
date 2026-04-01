import { DivisionsApi } from "../../api"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useRestoreDivision(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["restore-division", id],
    mutationFn: async () => await DivisionsApi.restore(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
