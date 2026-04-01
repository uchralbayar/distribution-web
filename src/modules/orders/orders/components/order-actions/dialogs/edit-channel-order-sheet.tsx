import { useUpdateChannelOrder } from "../../../hooks/useUpdateChannelOrder"
import { EditChannelOrderForm } from "../../order-forms/channel-order-forms/channel-order-form"
import { ChannelOrderFormData } from "../../order-forms/channel-order-forms/channel-order-form-schema"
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

export function EditChannelOrderSheet(props: Props) {
  const { id, open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useUpdateChannelOrder(id)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: ChannelOrderFormData) {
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
      title="Сувгийн захиалга засварлах"
      description="Энд сувгийн захиалгын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EditChannelOrderForm
          orderId={id}
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="ChannelOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
