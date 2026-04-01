"use client"

import { changeWarehouseToSelectedItems } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useChangeWarehouseToSelectedItems = (id: string, itemIds: string[]) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["refund-items-to-warehouse", id],
    mutationFn: async (warehouseId: string) => {
      await changeWarehouseToSelectedItems(id, itemIds, warehouseId)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useChangeWarehouseToSelectedItems
