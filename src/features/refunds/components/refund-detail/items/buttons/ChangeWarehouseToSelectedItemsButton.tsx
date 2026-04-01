"use client"

import ChangeWarehouseToSelectedItemsForm from "../../../forms/ChangeWarehouseToSelectedItemsForm"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { IRefundResponse } from "@/features/refunds/types/Responses/IRefundResponse"
import { Loader2, Plus, Warehouse } from "lucide-react"
import React, { useEffect, useState } from "react"

interface IProps {
  refund: IRefundResponse
  selectedIds: string[]
  onDataChanged: () => void
}

const ChangeWarehouseToSelectedItemsButton: React.FC<IProps> = ({ refund, selectedIds, onDataChanged }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isSelecting, setSelecting] = useState<boolean>(false)

  // const handleSubmit = async (id: string) => {
  //   try {
  //     await mutateAsync(id)
  //   } catch (error) {
  //     ErrorToast(error)
  //   }
  // }

  if (isSelecting) {
    return (
      <Button variant="ghost" className="flex items-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>Агуулах хуваарилах</span>
      </Button>
    )
  }

  if (refund.status.id != 0 || selectedIds <= []) {
    return (
      <Button variant="ghost" className="flex items-center gap-2" disabled>
        <Warehouse className="h-5 w-5" />
        <span>Агуулах хуваарилах</span>
      </Button>
    )
  }

  return (
    <>
      <Button variant="ghost" className="flex items-center gap-2" onClick={() => setOpen(true)}>
        <Warehouse className="h-5 w-5" />
        <span>Агуулах хуваарилах</span>
      </Button>
      <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Агуулах хуваарилах</DialogTitle>
            <DialogDescription>
              Энд тухайн барааны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </DialogDescription>
          </DialogHeader>
          <ChangeWarehouseToSelectedItemsForm
            refundId={refund.id}
            selectedIds={selectedIds}
            onUpdating={(value) => setSelecting(value)}
            onDataChanged={() => {
              setOpen(false)
              onDataChanged()
            }}
          />
          <DialogFooter>
            <Button type="submit" form="RefundItemsToWarehouseForm" disabled={isSelecting}>
              {isSelecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ChangeWarehouseToSelectedItemsButton
