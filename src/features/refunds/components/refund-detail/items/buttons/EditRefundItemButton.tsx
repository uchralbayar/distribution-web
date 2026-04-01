"use client"

import { IRefundItemResponse } from "../../../../types/Responses/IRefundItemResponse"
import { IRefundResponse } from "../../../../types/Responses/IRefundResponse"
import EditRefundItemForm from "../../../forms/EditRefundItemForm"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Edit, Loader2 } from "lucide-react"
import { useState } from "react"

interface IProps {
  refund: IRefundResponse
  item: IRefundItemResponse
  onItemUpdated: () => void
}

const EditRefundItemButton: React.FC<IProps> = ({ refund, item, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  if (refund.status.id != 0 || item.isExternal) {
    return <Edit className="h-5 w-5 text-muted" />
  }

  return (
    <>
      {isUpdating ? (
        <Loader2 className="h-4 w-4 animate-spin hover:text-warning" />
      ) : (
        <Edit className="h-4 w-4 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Бараа засварлах</DialogTitle>
            <DialogDescription>
              Энд тухайн барааны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </DialogDescription>
          </DialogHeader>
          <EditRefundItemForm
            refundId={refund.id}
            itemId={item.id}
            onUpdating={(value) => setIsUpdating(value)}
            onItemUpdated={() => {
              setOpen(false)
              onItemUpdated()
            }}
          />
          <DialogFooter>
            <Button type="submit" form="EditRefundItemForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default EditRefundItemButton
