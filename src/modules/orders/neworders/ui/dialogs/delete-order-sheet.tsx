import { useDeleteOrderAction } from "../actions/useDeleteOrderAction"
import { OrderConstants } from "../constants"
import { DeleteOrderForm } from "../forms/delete"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  id: string
  highlight: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  children?: React.ReactNode
}

export function DeleteOrderSheet({
  id,
  highlight,
  open,
  onOpenChange,
  onPendingChange,
  onSuccess,
  children,
}: Props) {
  const { isPending, handleSubmit } = useDeleteOrderAction(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={OrderConstants.texts.delete.dialogTitle}
      description={OrderConstants.texts.delete.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<DeleteOrderForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="DeleteOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
