import { useCreate__Entity__Action } from "../actions/useCreate__Entity__Action"
import { __Entity__Constants } from "../constants"
import { __Entity__Form } from "../form"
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

export function Create__Entity__Sheet({ open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isPending, handleSubmit } = useCreate__Entity__Action(onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={__Entity__Constants.texts.create.sheetTitle}
      description={__Entity__Constants.texts.create.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<__Entity__Form container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="__Entity__Form" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

