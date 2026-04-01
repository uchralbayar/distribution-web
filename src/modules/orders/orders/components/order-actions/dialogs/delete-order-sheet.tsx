import { useDeleteOrder } from "../../../hooks/useDeleteOrder"
import { DeleteOrderForm } from "../../order-forms/delete-order-form/delete-order-form"
import { DeleteOrderFormData } from "../../order-forms/delete-order-form/delete-order-form-schema"
import ErrorToast from "@/components/error-toast"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { toast } from "@/components/ui/use-toast"
import SaveButton from "@/features/infos/common/buttons/save-button"
import React, { ReactElement, useState } from "react"

interface IProps {
  orderId: string
  orderNumber: string
  open: boolean
  onOpenChange: (value: boolean) => void
  onDeleted: () => void
}

const DeleteOrderSheet: React.FC<IProps> = ({ orderId, orderNumber, open, onOpenChange, onDeleted }) => {
  const { isDeleting, deleteAsync } = useDeleteOrder(orderId)

  const handleSubmit = async (data: DeleteOrderFormData) => {
    try {
      await deleteAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onOpenChange(false)
      onDeleted()
    } catch (error) {
      ErrorToast(error, ["ReasonType", "ReasonNote"])
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Захиалга устгах</SheetTitle>
          <SheetDescription>
            `<span className="text-lg font-bold">{orderNumber}</span>` дугаартай захиалга устгах гэж байна.
            Устгахын тулд заавал шалтгаан сонгох шаардлагатай. Дуусаад хадгалах дээр дарна уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <DeleteOrderForm id="DeleteOrderForm" onSubmit={handleSubmit} />
        </div>
        <SheetFooter>
          <SaveButton form="DeleteOrderForm" isPending={isDeleting} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default DeleteOrderSheet
