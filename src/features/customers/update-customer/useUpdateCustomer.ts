import { CustomersRoutes } from "../api-routes"
import { UpdateCustomerRequest } from "./update-customer-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateCustomerAsync = async (id: string, request: UpdateCustomerRequest) => {
  return await api.put(CustomersRoutes.update(id), request)
}

export const useUpdateCustomer = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-customer", id],
    mutationFn: async (request: UpdateCustomerRequest) => await updateCustomerAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
