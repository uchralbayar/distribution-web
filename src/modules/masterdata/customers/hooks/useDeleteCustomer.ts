import { CustomersKeys } from "../keys"
import { CustomersRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteCustomer(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CustomersKeys.mutation.delete(id),
    mutationFn: async () => {
      await api.delete(CustomersRoutes.delete(id))
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CustomersKeys.query.all }),
        queryClient.invalidateQueries({ queryKey: CustomersKeys.query.detail(id) }),
      ])
    },
    retry: false,
  })
}
