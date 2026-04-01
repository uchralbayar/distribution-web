import { useCreateMovementOrder } from "../../../hooks/useCreateMovementOrder"
import { MovementOrderForm } from "../../order-forms/movement-order-forms/movement-order-form"
import { MovementOrderFormData } from "../../order-forms/movement-order-forms/movement-order-form-schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function CreateMovementOrderSheet(props: Props) {
  const { open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useCreateMovementOrder()
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: MovementOrderFormData) {
    try {
      await mutateAsync(data)
      onSaved?.()
      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title="Шинэ хөдөлгөөний захиалга үүсгэх"
      description="Энд шинэ хөдөлгөөний захиалгын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<MovementOrderForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="MovementOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
