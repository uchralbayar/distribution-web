import { IRefundSummaryResponse } from "../../types/Responses/RefundSummaryResponse"
import EditRefundForm from "../forms/EditRefundForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  refund: IRefundSummaryResponse
  onRefundUpdated: () => void
}

const EditRefundButton: React.FC<IProps> = ({ refund, onRefundUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  if (refund.externalId || refund.status.id == 1) {
    return <Edit className="h-5 w-5 text-muted" />
  }

  return (
    <>
      {isUpdating ? (
        <Loader2 className="h-5 w-5 animate-spin hover:text-warning" />
      ) : (
        <Edit className="h-5 w-5 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Захиалга засварлах</SheetTitle>
            <SheetDescription>
              Энд захиалгын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <EditRefundForm
            refundId={refund.id}
            onUpdating={(value) => setIsUpdating(value)}
            onRefundUpdated={() => {
              setOpen(false)
              onRefundUpdated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="EditRefundForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default EditRefundButton
