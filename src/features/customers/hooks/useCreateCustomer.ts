"use client"

import { createCustomer } from "../apis"
import { CreateCustomerType } from "../types/create-customer-type"
import { useMutation } from "@tanstack/react-query"

const useCreateCustomer = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-customer"],
    mutationFn: async (request: CreateCustomerType) => {
      return await createCustomer(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateCustomer
