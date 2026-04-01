import React, { ReactNode } from "react"

type Props = {
  className?: string
  children?: ReactNode
}

export const PageContent: React.FC<Props> = ({ className, children }) => {
  return <div className={className}>{children}</div>
}
