import { useRestoreUserAction } from "../actions/useRestoreUserAction"
import { UserConstants } from "../constants"
import { RestoreDialog } from "@/shared/dialogs/restore-dialog"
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

export function RestoreUserDialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useRestoreUserAction(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <RestoreDialog
      title={UserConstants.texts.restore.dialogTitle}
      message={UserConstants.texts.restore.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </RestoreDialog>
  )
}
