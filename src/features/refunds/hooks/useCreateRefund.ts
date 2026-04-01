"use client"

import { createRefund } from "../apis"
import { ICreateRefundRequest } from "../types/Requests/ICreateRefundRequest"
import { useMutation } from "@tanstack/react-query"

const useCreateRefund = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-transport-order"],
    mutationFn: async (request: ICreateRefundRequest) => {
      return await createRefund(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateRefund
