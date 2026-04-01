import { useReprocessMessageAction } from "../actions/useReprocessMessageAction"
import { BaseDialog } from "@/shared/dialogs/base-dialog"
import React, { useEffect } from "react"

type Props = {
  id: string
  module: number
  isInbox: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  children?: React.ReactNode
}

export function ReprocessMessageDialog(props: Props) {
  const { id, module, isInbox, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useReprocessMessageAction(id, module, isInbox, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <BaseDialog
      title="Дахин ажлуулах"
      message={<p>Та дахин ажлуулахдаа итгэлтэй байна уу?</p>}
      open={open}
      onOpenChange={onOpenChange}
      actionText="Ажлуулах"
      onAction={handleSubmit}
    >
      {children}
    </BaseDialog>
  )
}
