import { useDelete__Entity__Action } from "../actions/useDelete__Entity__Action"
import { __Entity__Constants } from "../constants"
import { DeleteDialog } from "@/shared/dialogs/delete-dialog"
import React, { useEffect } from "react"

type Props = {
  id: string
  highlight: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  children?: React.ReactNode
}

export function Delete__Entity__Dialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useDelete__Entity__Action(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <DeleteDialog
      title={__Entity__Constants.texts.delete.dialogTitle}
      message={__Entity__Constants.texts.delete.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </DeleteDialog>
  )
}

