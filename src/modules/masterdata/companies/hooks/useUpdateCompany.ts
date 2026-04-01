import { UpdateCompanyRequest } from "../types/UpdateCompanyRequest"
import { CompaniesRoutes } from "../api-routes"
import { CompaniesKeys } from "../keys"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateCompany(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CompaniesKeys.mutation.update(id),
    mutationFn: async (request: UpdateCompanyRequest) => {
      await api.put(CompaniesRoutes.update(id), request)
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CompaniesKeys.query.all }),
        queryClient.invalidateQueries({ queryKey: CompaniesKeys.query.detail(id) }),
      ])
    },
    retry: false,
  })
}
