import { CreateCompanyRequest } from "../types/CreateCompanyRequest"
import { CompaniesRoutes } from "../api-routes"
import { CompaniesKeys } from "../keys"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateCompany() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CompaniesKeys.mutation.create,
    mutationFn: async (request: CreateCompanyRequest) => {
      await api.post(CompaniesRoutes.create(), request)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: CompaniesKeys.query.all })
    },
    retry: false,
  })
}
