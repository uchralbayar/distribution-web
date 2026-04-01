import { OrderResponse } from "../../order-schema"
import { ProductResponse } from "../product-schema"
import DeleteOrderItemDialog from "./delete-order-item-dialog"
import { useDeleteOrderItem } from "./useDeleteOrderItem"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  order: OrderResponse
  item: ProductResponse
  onItemDeleted: () => void
}

const RemoveOrderItemButton: React.FC<IProps> = ({ order, item, onItemDeleted }) => {
  const { isDeleting, deleteAsync } = useDeleteOrderItem(order.id, item.id)

  const handleSubmit = async () => {
    try {
      await deleteAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onItemDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <DeleteOrderItemDialog productSku={item.productSku} onAction={handleSubmit}>
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin hover:text-danger" />
        ) : order.status.id != 1 ? (
          <Trash2 className="h-4 w-4 text-muted-foreground" />
        ) : (
          <Trash2 className="h-4 w-4 cursor-pointer hover:text-danger" />
        )}
      </DeleteOrderItemDialog>
    </>
  )
}

export default RemoveOrderItemButton
