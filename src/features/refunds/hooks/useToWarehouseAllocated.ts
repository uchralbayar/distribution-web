"use client"

import { toWarehouseAllocated } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useToWarehouseAllocated = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["to-warehouse-allocated", id],
    mutationFn: async () => {
      return await toWarehouseAllocated(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useToWarehouseAllocated
