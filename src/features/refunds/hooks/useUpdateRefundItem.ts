"use client"

import { updateRefundItem } from "../apis"
import { IUpdateRefundItemRequest } from "../types/Requests/IUpdateRefundItemRequest"
import { useMutation } from "@tanstack/react-query"

const useUpdateRefundItem = (id: string, itemId: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["update-refund-item", id, itemId],
    mutationFn: async (request: IUpdateRefundItemRequest) => {
      await updateRefundItem(id, itemId, request)
    },
    retry: false,
  })

  return { isUpdating: isLoading, mutateAsync }
}

export default useUpdateRefundItem
