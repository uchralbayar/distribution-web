import React, { ReactNode } from "react"

type Props = {
  children?: ReactNode
}

export const PageTitle: React.FC<Props> = ({ children }) => {
  return (
    <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
      {children}
    </h1>
  )
}
