"use client"

import { updateCustomer } from "../apis"
import { UpdateCustomerType } from "../types/update-customer-type"
import { useMutation } from "@tanstack/react-query"

const useUpdateCustomer = () => {
  const { isPending: isUpdating, mutateAsync } = useMutation({
    mutationKey: ["update-customer"],
    mutationFn: async ({ id, request }: { id: string; request: UpdateCustomerType }) => {
      return await updateCustomer(id, request)
    },
    retry: false,
  })

  return { isUpdating, mutateAsync }
}

export default useUpdateCustomer
