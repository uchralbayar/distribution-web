import { useDeleteUserAction } from "../actions/useDeleteUserAction"
import { UserConstants } from "../constants"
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

export function DeleteUserDialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useDeleteUserAction(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <DeleteDialog
      title={UserConstants.texts.delete.dialogTitle}
      message={UserConstants.texts.delete.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </DeleteDialog>
  )
}
