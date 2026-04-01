import React, { ReactNode } from "react"

interface IProps {
  children: ReactNode
}

const SendComponentContainer = ({ children }: IProps) => {
  return <div className="flex gap-1 rounded border border-dashed p-2">{children}</div>
}

export { SendComponentContainer }
