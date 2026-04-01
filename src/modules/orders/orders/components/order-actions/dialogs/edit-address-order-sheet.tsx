import { useUpdateAddressOrder } from "../../../hooks/useUpdateAddressOrder"
import { EditAddressOrderForm } from "../../order-forms/address-order-forms/address-order-form"
import { AddressOrderFormData } from "../../order-forms/address-order-forms/address-order-form-schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  id: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function EditAddressOrderSheet(props: Props) {
  const { id, open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useUpdateAddressOrder(id)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: AddressOrderFormData) {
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
      title="Хаягийн захиалга засварлах"
      description="Энд хаягийн захиалгын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EditAddressOrderForm
          orderId={id}
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="AddressOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
