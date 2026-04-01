"use client"

import { deleteRefund } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteRefund = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["delete-refund", id],
    mutationFn: async () => {
      return await deleteRefund(id)
    },
    retry: false,
  })

  return { isDeleting: isLoading, mutateAsync }
}

export default useDeleteRefund
