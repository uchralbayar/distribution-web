import { useCreateOrderAction } from "../actions/useCreateOrderAction"
import { OrderConstants } from "../constants"
import { ChannelOrderForm } from "../forms/channel"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  children?: React.ReactNode
}

export function CreateChannelOrderSheet({
  open,
  onOpenChange,
  onPendingChange,
  onSuccess,
  children,
}: Props) {
  const { isPending, handleSubmit } = useCreateOrderAction(onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={OrderConstants.texts.create.sheetTitle}
      description={OrderConstants.texts.create.sheetDescription}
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
