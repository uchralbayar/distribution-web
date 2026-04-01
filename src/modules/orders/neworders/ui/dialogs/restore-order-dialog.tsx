import { useRestoreOrderAction } from "../actions/useRestoreOrderAction"
import { OrderConstants } from "../constants"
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

export function RestoreOrderDialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useRestoreOrderAction(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <RestoreDialog
      title={OrderConstants.texts.restore.dialogTitle}
      message={OrderConstants.texts.restore.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </RestoreDialog>
  )
}
