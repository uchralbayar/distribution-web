import { useCreateChannelOrder } from "../../../hooks/useCreateChannelOrder"
import { ChannelOrderForm } from "../../order-forms/channel-order-forms/channel-order-form"
import { ChannelOrderFormData } from "../../order-forms/channel-order-forms/channel-order-form-schema"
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

export function CreateChannelOrderSheet(props: Props) {
  const { open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useCreateChannelOrder()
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
      title="Шинэ сувгийн захиалга үүсгэх"
      description="Энд шинэ сувгийн захиалгын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<ChannelOrderForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="ChannelOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
