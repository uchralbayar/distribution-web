import { DivisionsApi } from "../../api"
import { UpdateDivisionRequest } from "../../contracts/UpdateDivisionRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateDivision(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update-division", id],
    mutationFn: async (request: UpdateDivisionRequest) => await DivisionsApi.update(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.all }),
        queryClient.invalidateQueries({ queryKey: keys.detail(id) }),
      ])
    },
    retry: false,
  })
}
