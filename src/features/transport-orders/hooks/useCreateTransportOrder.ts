"use client"

import { createTransportOrder } from "../apis"
import { ICreateTransportOrderRequest } from "../types/Requests/ICreateTransportOrderRequest"
import { useMutation } from "@tanstack/react-query"

const useCreateTransportOrder = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-transport-order"],
    mutationFn: async (request: ICreateTransportOrderRequest) => {
      return await createTransportOrder(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateTransportOrder
