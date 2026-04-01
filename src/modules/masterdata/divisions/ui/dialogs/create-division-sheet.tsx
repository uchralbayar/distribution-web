import { useCreateDivisionAction } from "../actions/useCreateDivisionAction"
import { DivisionConstants } from "../constants"
import { DivisionForm } from "../form"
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

export function CreateDivisionSheet({ open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isPending, handleSubmit } = useCreateDivisionAction(onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={DivisionConstants.texts.create.sheetTitle}
      description={DivisionConstants.texts.create.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<DivisionForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="DivisionForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
