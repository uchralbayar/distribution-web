import React, { Fragment, ReactNode } from "react"

interface IProps {
  status: {
    id: number
    name: string
    description: string
  }
  isSap?: boolean
  value?: string | null
  error?: string | null
  children?: ReactNode
}

export const SendComponent = ({ status, isSap, value, error, children }: IProps) => {
  const isRetry = status.id == 1 || status.id == 3

  const getColor = (id: number) => {
    switch (id) {
      case 0:
        return "text-gray-600 border-gray-600 bg-gray-100"
      case 1:
        return "text-blue-600 border-blue-600 bg-blue-100"
      case 2:
        return "text-yellow-600 border-yellow-600 bg-yellow-100"
      case 3:
        return "text-red-600 border-red-600 bg-red-100"
      case 4:
        return "text-green-600 border-green-600 bg-green-100"
      default:
        return ""
    }
  }

  const valueOrError = (value?: string | null, error?: string | null) => {
    if (!value && !error) {
      return <></>
    } else if (value) {
      return <span className="text-[8px]">{value}</span>
    } else {
      return <span className="text-red max-w-[250px] text-[8px] leading-normal">{error}</span>
    }
  }

  return (
    <div className={`flex w-full gap-2 rounded border p-1 ${getColor(status.id)}`}>
      <div className="flex flex-auto flex-col items-center justify-center">
        <div className="text-xs">{status.description}</div>
        {valueOrError(value, error)}
      </div>
      {(isSap || isRetry) && (
        <div className="flex w-8 flex-none flex-col items-center justify-center gap-1">
          {isSap && <img src="/images/sap-64x32.png" className="h-4" />}
          {isRetry && children}
        </div>
      )}
    </div>
  )

  // return (
  //   <div className="flex items-center">
  //     <div className={`flex w-full flex-col rounded border p-1 text-center text-xs ${getColor(status.id)}`}>
  //       <div className="flex gap-1">
  //         <span>{status.description}</span>
  //         {isSap && <img src="/images/sap-64x32.png" className="h-4 pr-2" />}
  //       </div>
  //       {error ? (
  //         <span className="text-red max-w-[250px] text-[8px] leading-normal">{error}</span>
  //       ) : (
  //         value && <span className="text-[8px]">{value}</span>
  //       )}
  //     </div>
  //     <div className="pl-2">{(status.id == 1 || status.id == 3) && children}</div>
  //   </div>
  // )
}
