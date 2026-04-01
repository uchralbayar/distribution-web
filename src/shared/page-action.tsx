import React, { ReactNode } from "react"

type Props = {
  children?: ReactNode
}

export const PageAction: React.FC<Props> = ({ children }) => {
  return <div className="hidden items-center gap-2 md:ml-auto md:flex">{children}</div>
}
