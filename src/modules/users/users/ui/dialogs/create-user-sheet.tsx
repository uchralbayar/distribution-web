import { useCreateUserAction } from "../actions/useCreateUserAction"
import { UserConstants } from "../constants"
import { UserForm } from "../form"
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

export function CreateUserSheet({ open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isPending, handleSubmit } = useCreateUserAction(onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={UserConstants.texts.create.sheetTitle}
      description={UserConstants.texts.create.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<UserForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="UserForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
