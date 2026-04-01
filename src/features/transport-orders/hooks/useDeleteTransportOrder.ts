"use client"

import { deleteTransportOrder } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteTransportOrder = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["delete-transport-order", id],
    mutationFn: async () => {
      return await deleteTransportOrder(id)
    },
    retry: false,
  })

  return { isDeleting: isLoading, mutateAsync }
}

export default useDeleteTransportOrder
