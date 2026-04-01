"use client"

import { removeCustomerPoint } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useRemoveCustomerPoint = () => {
  const { isPending: isDeleting, mutateAsync } = useMutation({
    mutationKey: ["delete-customer-point"],
    mutationFn: async ({ id, pointId }: { id: string; pointId: string }) => {
      return await removeCustomerPoint(id, pointId)
    },
    retry: false,
  })

  return { isDeleting, mutateAsync }
}

export default useRemoveCustomerPoint
