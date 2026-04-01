import { Flag, User2, Warehouse } from "lucide-react"
import React from "react"

type Props = {
  type: {
    id: number
    name: string
    description: string
  }
  movementType?: {
    id: number
    name: string
    description: string
  } | null
}

export const OrderTypeComponent = ({ type, movementType }: Props) => {
  return (
    <div className={`flex items-center gap-2`}>
      {type.name == "Movement" ? (
        <Warehouse className="h-4 w-4" />
      ) : type.name == "Channel" ? (
        <User2 className="h-4 w-4" />
      ) : (
        <Flag className="h-4 w-4" />
      )}
      <div className="flex flex-col">
        <span>{type.description}</span>
        {movementType && <span className="text-center text-xs">{`(${movementType.description})`}</span>}
      </div>
    </div>
  )
}
