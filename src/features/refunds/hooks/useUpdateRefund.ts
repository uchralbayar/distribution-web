"use client"

import { updateRefund } from "../apis"
import { IUpdateRefundRequest } from "../types/Requests/IUpdateRefundRequest"
import { useMutation } from "@tanstack/react-query"

const useUpdateRefund = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["update-refund", id],
    mutationFn: async (request: IUpdateRefundRequest) => {
      await updateRefund(id, request)
    },
    retry: false,
  })

  return { isUpdating: isLoading, mutateAsync }
}

export default useUpdateRefund
