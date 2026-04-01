"use client"

import { cancelWarehouseAllocated } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useCancelWarehouseAllocated = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-warehouse-allocated", id],
    mutationFn: async () => {
      return await cancelWarehouseAllocated(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelWarehouseAllocated
