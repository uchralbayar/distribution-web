import { OrderResponse } from "../../order-schema"
import { Button } from "@/components/ui/button"
import { Loader2, Plus } from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

interface IProps {
  order: OrderResponse
  isLoading: boolean
}

const AddOrderItemButton: React.FC<IProps> = ({ order, isLoading }) => {
  if (order.status.id != 1) {
    return (
      <Button variant="ghost" disabled={true}>
        <Plus className="mr-2 h-5 w-5" />
        <span>Бараа нэмэх</span>
      </Button>
    )
  }

  return (
    <Link href={`/orders/${order.id}/items/add-item`}>
      <Button variant="ghost" disabled={isLoading} className="hover:text-primary">
        {isLoading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Plus className="mr-1 h-4 w-4" />}
        <span>Бараа нэмэх</span>
      </Button>
    </Link>
  )
}

export default AddOrderItemButton
