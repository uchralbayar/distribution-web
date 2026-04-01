import { useRestore__Entity__Action } from "../actions/useRestore__Entity__Action"
import { __Entity__Constants } from "../constants"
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

export function Restore__Entity__Dialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useRestore__Entity__Action(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <RestoreDialog
      title={__Entity__Constants.texts.restore.dialogTitle}
      message={__Entity__Constants.texts.restore.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      onAction={handleSubmit}
    >
      {children}
    </RestoreDialog>
  )
}

