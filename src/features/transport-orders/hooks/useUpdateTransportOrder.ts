"use client"

import { updateTransportOrder } from "../apis"
import { IUpdateTransportOrderRequest } from "../types/Requests/IUpdateTransportOrderRequest"
import { useMutation } from "@tanstack/react-query"

const useUpdateTransportOrder = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["update-transport-order", id],
    mutationFn: async (request: IUpdateTransportOrderRequest) => {
      await updateTransportOrder(id, request)
    },
    retry: false,
  })

  return { isUpdating: isLoading, mutateAsync }
}

export default useUpdateTransportOrder
