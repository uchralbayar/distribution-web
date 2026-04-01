"use client"

import { cancelTransportOrder } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useCancelTransportOrder = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-transport-order", id],
    mutationFn: async () => {
      return await cancelTransportOrder(id)
    },
    retry: false,
  })

  return { isCanceling: isLoading, mutateAsync }
}

export default useCancelTransportOrder
