import { PageAction } from "./page-action"
import { PageBack } from "./page-back"
import { PageTitle } from "./page-title"
import { cn } from "@/lib/utils"
import React, { ReactNode } from "react"

interface IProps {
  title?: string
  showBack?: boolean
  className?: string
  actions?: ReactNode
  children?: ReactNode
}

export const PageHeader: React.FC<IProps> = ({ title, showBack, className, actions, children }) => {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {showBack && <PageBack />}
      {title && <PageTitle>{title}</PageTitle>}
      {actions && <PageAction>{actions}</PageAction>}
      {children}
    </div>
  )
}
