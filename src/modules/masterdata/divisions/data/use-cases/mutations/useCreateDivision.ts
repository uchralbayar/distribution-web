import { DivisionsApi } from "../../api"
import { CreateDivisionRequest } from "../../contracts/CreateDivisionRequest"
import { keys } from "../queries/keys"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateDivision() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["create-division"],
    mutationFn: async (request: CreateDivisionRequest) => await DivisionsApi.create(request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.all })
    },
    retry: false,
  })
}
