import { ArrowDown, ArrowRight } from "lucide-react"
import { ArrowUp } from "lucide-react"
import React from "react"

type Props = {
  id: number
  name: string
  description: string
}

export const OrderPriorityComponent = ({ id, name, description }: Props) => {
  return (
    <div className={`flex items-center gap-2`}>
      {name == "High" ? (
        <ArrowUp className={`h-4 w-4`} />
      ) : name == "Low" ? (
        <ArrowDown className={`h-4 w-4`} />
      ) : (
        <ArrowRight className={`h-4 w-4`} />
      )}
      <span>{description}</span>
    </div>
  )
}
