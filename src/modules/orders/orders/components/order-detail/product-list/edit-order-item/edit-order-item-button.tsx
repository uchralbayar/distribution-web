import { OrderResponse } from "../../order-schema"
import { Edit } from "lucide-react"
import Link from "next/link"
import React from "react"

interface IProps {
  order: OrderResponse
  itemId: string
}

const EditOrderItemButton: React.FC<IProps> = ({ order, itemId }) => {
  if (order.status.id != 1) {
    return <Edit className="h-4 w-4 text-muted-foreground" />
  }

  return (
    <Link href={`/orders/${order.id}/items/${itemId}`}>
      <Edit className="h-4 w-4 cursor-pointer hover:text-warning" />
    </Link>
  )
}

export default EditOrderItemButton
