import { CreateCustomerRequest } from "../types/CreateCustomerRequest"
import { CustomersKeys } from "../keys"
import { CustomersRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: CustomersKeys.mutation.create,
    mutationFn: async (request: CreateCustomerRequest) => {
      await api.post(CustomersRoutes.create(), request)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: CustomersKeys.query.all })
    },
    retry: false,
  })
}
