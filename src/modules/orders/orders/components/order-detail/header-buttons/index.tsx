import { OrderResponse } from "../order-schema"
import { useToOrCancelWarehouseAllocated } from "./useToOrCancelWarehouseAllocated"
import { ToOrCancelButton } from "@/shared/buttons/to-or-cancel-button"
import React from "react"

type Props = {
  order: OrderResponse
  onChange?: () => void
}

export function OrderHeaderButtons({ order, onChange }: Props) {
  const warehouseAllocated = useToOrCancelWarehouseAllocated(order.id, order.status.id, onChange)

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      <ToOrCancelButton
        text="Агуулах хуваарилсан"
        isCancel={warehouseAllocated.isCancel}
        isPending={warehouseAllocated.isPending}
        disabled={warehouseAllocated.disabled}
        onClick={warehouseAllocated.handleSubmit}
      />
    </div>
  )
}
