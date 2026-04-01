import { useCreateTransportAction } from "../actions/useCreateTransportAction"
import { TransportConstants } from "../constants"
import { TransportForm } from "../form"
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

export function CreateTransportSheet({ open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isPending, handleSubmit } = useCreateTransportAction(onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={TransportConstants.texts.create.sheetTitle}
      description={TransportConstants.texts.create.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<TransportForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="TransportForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
