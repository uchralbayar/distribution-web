"use client"

import { IRefundResponse } from "../../../../types/Responses/IRefundResponse"
import AddRefundItemForm from "../../../forms/AddRefundItemForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Loader2, Plus } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  refund: IRefundResponse
  onItemAdded: () => void
}

const AddRefundItemButton: React.FC<IProps> = ({ refund, onItemAdded }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isAdding, setIsAdding] = useState<boolean>(false)

  if (isAdding) {
    return (
      <Button variant="ghost" className="flex items-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>Бараа нэмэх</span>
      </Button>
    )
  }

  if (refund.status.id != 0) {
    return (
      <Button variant="ghost" className="flex items-center gap-2" disabled>
        <Plus className="h-5 w-5" />
        <span>Бараа нэмэх</span>
      </Button>
    )
  }

  return (
    <>
      <Button variant="ghost" className="flex items-center gap-2" onClick={() => setOpen(true)}>
        <Plus className="h-5 w-5" />
        <span>Бараа нэмэх</span>
      </Button>
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ бараа нэмэх</SheetTitle>
            <SheetDescription>
              Энд шинэ барааны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <AddRefundItemForm
            refundId={refund.id}
            onAdding={(value) => setIsAdding(value)}
            onItemAdded={() => {
              setOpen(false)
              onItemAdded()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="AddRefundItemForm" disabled={isAdding}>
              {isAdding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default AddRefundItemButton
