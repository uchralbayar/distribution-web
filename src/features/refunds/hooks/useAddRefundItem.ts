"use client"

import { addRefundItem } from "../apis"
import { IAddRefundItemRequest } from "../types/Requests/IAddRefundItemRequest"
import { useMutation } from "@tanstack/react-query"

const useAddRefundItem = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["add-refund-item", id],
    mutationFn: async (request: IAddRefundItemRequest) => {
      return await addRefundItem(id, request)
    },
    retry: false,
  })

  return { isCreating: isLoading, mutateAsync }
}

export default useAddRefundItem
