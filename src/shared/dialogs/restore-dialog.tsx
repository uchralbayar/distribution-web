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

export function RestoreDialog(props: Props) {
  const { title = "Сэргээх", message, highlight, open, onOpenChange, onAction, children } = props

  const internalMessage = () => (
    <p>
      Та {highlight && <span className="text-lg font-bold">{highlight}</span>} сэргээхдээ итгэлтэй байна уу?
    </p>
  )

  return (
    <BaseDialog
      title={title}
      message={message ? message : internalMessage()}
      open={open}
      onOpenChange={onOpenChange}
      actionText="Сэргээх"
      onAction={onAction}
    >
      {children}
    </BaseDialog>
  )
}
