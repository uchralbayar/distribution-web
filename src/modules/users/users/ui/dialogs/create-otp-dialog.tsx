import { useCreateOtpAction } from "../actions/useCreateOtpAction"
import { UserConstants } from "../constants"
import { BaseDialog } from "@/shared/dialogs/base-dialog"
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

export function CreateOtpDialog(props: Props) {
  const { id, highlight, open, onOpenChange, onPendingChange, onSuccess, children } = props
  const { isPending, handleSubmit } = useCreateOtpAction(id, onSuccess)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <BaseDialog
      title={UserConstants.texts.createOtp.dialogTitle}
      message={UserConstants.texts.createOtp.confirmMessage(highlight)}
      open={open}
      onOpenChange={onOpenChange}
      actionText="Үүсгэх"
      onAction={handleSubmit}
    >
      {children}
    </BaseDialog>
  )
}
