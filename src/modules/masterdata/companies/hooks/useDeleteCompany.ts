import { CompaniesRoutes } from "../api-routes"
import { CompaniesKeys } from "../keys"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteCompany(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CompaniesKeys.mutation.delete(id),
    mutationFn: async () => {
      await api.delete(CompaniesRoutes.delete(id))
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
