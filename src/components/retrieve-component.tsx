import React, { ReactNode } from "react"

interface IProps {
  status: {
    id: number
    name: string
    description: string
  }
  isSap?: boolean
  value?: string | null
  error: string | null
  children?: ReactNode
}

export const RetrieveComponent = ({ status, isSap, value, error, children }: IProps) => {
  const getColor = (id: number) => {
    switch (id) {
      case 0:
        return "text-gray-600 border-gray-600 bg-gray-100"
      case 1:
        return "text-yellow-600 border-yellow-600 bg-yellow-100"
      case 2:
        return "text-red-600 border-red-600 bg-red-100"
      case 3:
        return "text-green-600 border-green-600 bg-green-100"
      default:
        return ""
    }
  }

  return (
    <div className="flex items-center">
      <div className={`flex w-full flex-col rounded border p-1 text-center text-xs ${getColor(status.id)}`}>
        <span>{status.description}</span>
        {error ? (
          <span className="text-red max-w-[200px] text-[8px] leading-normal">{error}</span>
        ) : (
          value && <span className="text-[8px]">{value}</span>
        )}
      </div>
      <div className="pl-2">{(status.id == 0 || status.id == 2) && children}</div>
    </div>
  )
}
