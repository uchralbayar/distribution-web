import { useChangeWarehouseToSelectedItems } from "../../../../hooks/line-items/useChangeWarehouseToSelectedItems"
import { OrderResponse } from "../../order-schema"
import ChangeWarehouseToSelectedItemsDialog from "./change-warehouse-to-selected-items-dialog"
import { ChangeWarehouseToSelectedItemsRequest } from "./change-warehouse-to-selected-items-form-schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Warehouse } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  order: OrderResponse
  selectedIds: string[]
  onDataChanged: () => void
}

const ChangeWarehouseToSelectedItemsButton: React.FC<IProps> = ({ order, selectedIds, onDataChanged }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useChangeWarehouseToSelectedItems(order.id, onDataChanged)

  async function onSubmit(data: ChangeWarehouseToSelectedItemsRequest) {
    try {
      mutateAsync({
        lineItemIds: selectedIds,
        storageId: data.storageId,
        goodsPreparerId: data.goodsPreparerId,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      onDataChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (order.status.id != 1 || selectedIds <= []) {
    return (
      <Button variant="ghost" className="flex items-center gap-2" disabled>
        <Warehouse className="h-5 w-5" />
        <span>Агуулах хуваарилах</span>
      </Button>
    )
  }

  return (
    <>
      {isPending ? (
        <Button variant="ghost" className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Агуулах хуваарилах</span>
        </Button>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" onClick={() => setOpen(true)}>
          <Warehouse className="h-5 w-5" />
          <span>Агуулах хуваарилах</span>
        </Button>
      )}
      <ChangeWarehouseToSelectedItemsDialog
        open={open}
        isPending={isPending}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default ChangeWarehouseToSelectedItemsButton
