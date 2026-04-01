"use client"

import { changeWarehouse } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useChangeWarehouse = (id: string, itemId: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["refund-item-to-warehouse", id, itemId],
    mutationFn: async (warehouseId: string) => {
      await changeWarehouse(id, itemId, warehouseId)
    },
    retry: false,
  })

  return { isUpdating: isLoading, mutateAsync }
}

export default useChangeWarehouse
