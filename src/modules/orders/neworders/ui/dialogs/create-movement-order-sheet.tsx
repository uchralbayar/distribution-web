import { useCreateOrderAction } from "../actions/useCreateOrderAction"
import { OrderConstants } from "../constants"
import { MovementOrderForm } from "../forms/movement"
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

export function CreateMovementOrderSheet({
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
      form={<MovementOrderForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="MovementOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
