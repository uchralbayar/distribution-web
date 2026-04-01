import { useRestoreDivisionAction } from "../actions/useRestoreDivisionAction"
import { DivisionConstants } from "../constants"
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

export function RestoreDivisionDialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useRestoreDivisionAction(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <RestoreDialog
      title={DivisionConstants.texts.restore.dialogTitle}
      message={DivisionConstants.texts.restore.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </RestoreDialog>
  )
}
