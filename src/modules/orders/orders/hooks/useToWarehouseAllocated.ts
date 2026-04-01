"use client"

import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export function useToWarehouseAllocated(id: string) {
  return useMutation({
    mutationKey: ["orders", id, "to-warehouse-allocated"],
    mutationFn: async () => {
      return await warehouseApi.put(`/orders/${id}/to-warehouse-allocated`)
    },
    retry: false,
  })
}
