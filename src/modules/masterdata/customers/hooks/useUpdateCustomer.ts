import { CustomersRoutes } from "../api-routes"
import { CustomersKeys } from "../keys"
import { UpdateCustomerRequest } from "../types/UpdateCustomerRequest"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useUpdateCustomer(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CustomersKeys.mutation.update(id),
    mutationFn: async (request: UpdateCustomerRequest) => {
      await api.put(CustomersRoutes.update(id), request)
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
