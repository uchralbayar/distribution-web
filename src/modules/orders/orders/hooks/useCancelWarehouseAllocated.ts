"use client"

import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export function useCancelWarehouseAllocated(id: string) {
  return useMutation({
    mutationKey: ["orders", id, "cancel-warehouse-allocated"],
    mutationFn: async () => {
      return await warehouseApi.put(`/orders/${id}/cancel-warehouse-allocated`)
    },
    retry: false,
  })
}
