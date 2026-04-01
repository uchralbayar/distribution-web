"use client"

import { removeRefundItem } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useRemoveRefundItem = (id: string, itemId: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["remove-refund-item", id, itemId],
    mutationFn: async () => {
      return await removeRefundItem(id, itemId)
    },
    retry: false,
  })

  return { isDeleting: isLoading, mutateAsync }
}

export default useRemoveRefundItem
