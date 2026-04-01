import React from "react"

interface IProps {
  children: React.ReactNode
}

const RefundHeaderInfo: React.FC<IProps> = ({ children }) => {
  return <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">{children}</div>
}

export default RefundHeaderInfo
