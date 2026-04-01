"use client"

import ChangeWarehouseForm from "../../../forms/ChangeWarehouseForm"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { IRefundItemResponse } from "@/features/refunds/types/Responses/IRefundItemResponse"
import { IRefundResponse } from "@/features/refunds/types/Responses/IRefundResponse"
import { Edit, Loader2, Warehouse } from "lucide-react"
import { useState } from "react"

interface IProps {
  refund: IRefundResponse
  items: IRefundItemResponse
  onItemUpdated: () => void
}

const ChangeWarehouseButton: React.FC<IProps> = ({ refund, items, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  if (refund.status.id != 0 || items.isExternal) {
    return <Warehouse className="h-5 w-5 text-muted" />
  }

  return (
    <>
      {isUpdating ? (
        <Loader2 className="h-4 w-4 animate-spin hover:text-warning" />
      ) : (
        <Warehouse className="h-4 w-4 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Агуулах хуваарилах</DialogTitle>
            <DialogDescription>
              Энд тухайн барааны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </DialogDescription>
          </DialogHeader>
          <ChangeWarehouseForm
            refundId={refund.id}
            itemId={items.id}
            onUpdating={(value) => setIsUpdating(value)}
            onItemUpdated={() => {
              setOpen(false)
              onItemUpdated()
            }}
          />
          <DialogFooter>
            <Button type="submit" form="RefundItemToWarehouseForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ChangeWarehouseButton
