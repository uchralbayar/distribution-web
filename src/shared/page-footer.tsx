import React, { ReactNode } from "react"

type Props = {
  actions?: ReactNode
  children?: ReactNode
}

export const PageFooter: React.FC<Props> = ({ actions, children }) => {
  return (
    <div className="flex items-center justify-center gap-2 md:hidden">
      {actions}
      {children}
    </div>
  )
}
