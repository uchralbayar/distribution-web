"use client"

import { deleteTransportOrderItem } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteTransportOrderItem = (id: string, shipmentId: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["remove-transport-order-item", id, shipmentId],
    mutationFn: async () => {
      return await deleteTransportOrderItem(id, shipmentId)
    },
    retry: false,
  })

  return { isDeleting: isLoading, mutateAsync }
}

export default useDeleteTransportOrderItem
