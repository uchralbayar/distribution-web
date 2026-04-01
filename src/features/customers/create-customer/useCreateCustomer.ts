import { CustomersRoutes } from "../api-routes"
import { CreateCustomerRequest } from "./create-customer-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const createCustomerAsync = async (request: CreateCustomerRequest) => {
  return await api.post(CustomersRoutes.create, request)
}

export const useCreateCustomer = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-customer"],
    mutationFn: createCustomerAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
