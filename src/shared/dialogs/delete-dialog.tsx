import { BaseDialog } from "./base-dialog"
import React from "react"

type Props = {
  title?: string
  message?: React.ReactElement
  highlight?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onAction?: () => void
  children?: React.ReactNode
}

export function DeleteDialog(props: Props) {
  const { title = "Устгах", message, highlight, open, onOpenChange, onAction, children } = props

  const internalMessage = () => (
    <p>
      Та {highlight && <span className="text-lg font-bold">{highlight}</span>} устгахдаа итгэлтэй байна уу?
    </p>
  )

  return (
    <BaseDialog
      title={title}
      message={message ? message : internalMessage()}
      open={open}
      onOpenChange={onOpenChange}
      actionText="Устгах"
      onAction={onAction}
    >
      {children}
    </BaseDialog>
  )
}
