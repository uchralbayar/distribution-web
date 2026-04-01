"use client"

import { addCustomerPoint, createCustomer } from "../apis"
import { IAddCustomerPoint } from "../types/add-customer-point"
import { useMutation } from "@tanstack/react-query"

const useAddCustomerPoint = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["add-customer-point"],
    mutationFn: async ({ id, request }: { id: string; request: IAddCustomerPoint }) => {
      return await addCustomerPoint(id, request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useAddCustomerPoint
