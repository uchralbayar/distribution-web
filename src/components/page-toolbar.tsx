import React, { ReactNode } from "react"

interface IPageToolbarProps {
  title: string
  children?: ReactNode
}

const PageToolbar: React.FC<IPageToolbarProps> = ({ title, children }) => {
  return (
    <div className="flex items-center justify-between">
      <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">{title}</h1>
      <div className="flex items-center space-x-5">{children}</div>
    </div>
  )
}

export default PageToolbar
